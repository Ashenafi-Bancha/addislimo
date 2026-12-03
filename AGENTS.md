# Addis Limo

A pnpm workspace holding a **frontend** (live) and a **backend** (built and
tested, not yet wired to the frontend). Premium chauffeur and transportation
platform for Addis Ababa.

The frontend is a React + Vite + Tailwind CSS app running inside Figma Make.

## Development server

A Vite development server is **already running** on `$PORT` (default 8443).
You don't need to start it manually.

- Preview URL: the user can access the running app through the preview panel
- Hot reload: changes to source files are reflected immediately

## Project structure

This is the canonical project structure. Start with task-relevant files below.
Only follow imports or inspect other files when required, when a documented
path is missing, or when the repository contradicts this guide.

### Workspace root

- `package.json` — workspace scripts. They only delegate to `frontend/`; the
  Figma Make harness calls `pnpm run dev` / `pnpm run build` here, so the
  script *names* must not change
- `pnpm-workspace.yaml` — lists `frontend` (add `backend` when it is scaffolded)
- `tsconfig.base.json` — compiler options both apps extend
- `.figma/make/` — harness hooks (`dev`, `install`, `build`/`deploy`, `format`)
  and `site.json`, which supplies the page title and meta tags
- `dist/` — build output, git-ignored, published by `.figma/make/deploy`
- `vercel.json` — build settings for the live deployment (see
  `docs/DEPLOYMENT.md`). `server.mjs` and `Dockerfile` serve `dist/` on
  container hosts and are unused on Vercel
- `docs/ARCHITECTURE.md` — how the pieces fit together
- `docs/CLIENT-BRIEF.md` — the client's service PDF mapped to the files that
  own each item. **Read it before changing service or destination content**
- `backend/` — the Node 22 / Express 5 / PostgreSQL API. Bookings, dispatch,
  fleet, customers, finance, content and real admin authentication, with 63
  tests. The frontend calls it when `VITE_API_URL` is set and runs on its own
  when it is not; see "How the frontend uses it" in `backend/README.md`.
  **Read that file before changing anything under `backend/`** — the rules it
  enforces are written down there
- `compose.yaml` — the local PostgreSQL. `docs/RUNBOOK.md` is the sequence for
  bringing the whole system up

### `frontend/`

- `vite.config.ts` — React, Tailwind v4 and Figma Make plugins; the `@` alias
  for `src`; `build.outDir` pointed at `../dist`
- `index.html` — Vite shell with `#root`, loading `src/main.tsx`
- `src/main.tsx` — entrypoint; mounts `<RouterProvider><App /></RouterProvider>`
- `src/app/routes.ts` — **every page's id, URL, title and chrome.** Single
  source of truth for navigation
- `src/app/App.tsx` — maps each page id to its component
- `src/app/router.tsx` — small hash router; exposes `useRouter` / `useNavigate`
- `src/pages/*.tsx` — one component per page, each taking `{ navigate }`
- `src/components/layout/` — `Nav`, `Footer`, `SiteLayout`
- `src/components/sections/` — self-contained page sections a page composes
  (`HomeHero`, `TrustStrip`, `QuickLinks`). Reach for this when a section
  grows past a screenful of JSX inside a page
- `src/components/ui/` — shared presentational pieces and the pill button
  style objects, plus the motion primitives: `Reveal` (settles an element in
  when it scrolls into view), `CountUp` (headline figures) and
  `ScrollProgress`
- `src/config/site.ts` — brand name, tagline, contact details, socials, header
  nav. **Contact info and copy belong here, never inline in a component**
- `src/config/env.ts` — typed access to `VITE_*` variables
- `src/data/` — static site copy: services, fleet, destinations, partners.
  These are the **defaults**; pages read content through `useContent` from
  `src/features/cms`, which layers admin edits on top. Never import `data/`
  into a page for content the admin can edit
- `src/features/cms/` — editable-content layer: `content.ts` (shape and
  defaults), `schema.ts` (the fields the admin edits), `store.ts`
  (`useContent`, save/reset/export), `published.json` (committed edits). See
  "Editable content" in `docs/ARCHITECTURE.md`
- `src/features/booking/` — booking wizard options
- `src/features/i18n/` — English / Amharic. Wrap new copy in `t()` (or
  `tf()` for sentences with values) and add its Amharic keyed by the English:
  public site copy in `am.ts`, admin console copy in `am-admin.ts`. Both
  dictionaries load on demand, only once a visitor picks Amharic.
  `useContent` translates editable content the same way; the admin content
  editor reads `useAllContent` so it always edits the English source. Store
  enum values (statuses, partner types) in English and translate where shown
- `src/features/admin/` — the operations console: seed data, a shared
  in-memory store whose actions mirror future API calls, selectors that compute
  every figure, and `layout/`, `ui/`, `views/`. Every `/admin/*` route renders
  `pages/AdminDashboard.tsx`. See the "Admin console" section of
  `frontend/README.md` before changing it
- `src/lib/api/` — `fetch` wrapper and endpoint map for the backend. Used by
  `features/booking/submit.ts`, `features/admin/session.ts` and
  `features/admin/api.ts`; every call is a no-op unless `VITE_API_URL` is set
- `src/lib/utils/`, `src/hooks/` — small shared helpers, including the
  motion hooks `useReveal`, `useTilt` (3D pointer tilt), `useParallax` and
  `useReducedMotion`
- `src/types/index.ts` — domain types shared across features
- `src/styles/motion.css` — scroll reveals, 3D tilt, grain, button sheen and
  the single `prefers-reduced-motion` block that switches all of it off;
  `src/styles/forms.css` — public form controls (floating labels, choice
  cards, the booking step rail)
- `src/styles/tokens.css` — design tokens; `src/styles/index.css` — globals;
  `src/styles/responsive.css` — **all mobile adaptation lives here**, not in
  per-page `<style>` blocks. Most phones in Ethiopia are the primary target,
  so check every change at 375px
- `src/assets/images/` — bundled partner logos

`frontend/README.md` covers conventions and the list of known placeholders.

## Colour and motion

**The palette is the logo's, measured rather than picked.** Both halves come
out of `assets/images/addis-limo-website-logo.png`: the page is the black the
mark was drawn on (`--ink` `#000000`, four fifths of that file), and the gold
is the lettering's own metal, from the `#884A04` cast shadow through the
`#D89739` letter face to the `#FCD878` highlight. `tools/sample-brand-colours.py`
prints the figures, so a redrawn logo can be re-measured instead of re-guessed.

The five dark steps (`--ink` through `--surface-3` `#1C1C1C`) are neutral
lifts above that black, there to give cards and bands an edge against the
page. Change them in `styles/tokens.css`, never in a component: a literal hex
in a component is what the token system exists to prevent, and the last sweep
pulled 68 of them back out.

Gold is an accent, not a body colour: accent headings, small caps labels,
rules, the primary call to action. The letter face clears 4.5:1 on the page
and the two shadow tones do not, so those two stay behind decoration, never
behind type. The admin console keeps its own quieter neutrals on purpose: it
is a tool looked at for hours, not a brand surface.

**There is no 3D on the site.** A WebGL vehicle hero was built and removed:
the only convincing version needs a licensed car model, and photography suits
a chauffeur brand better. Nothing imports three.js, and the packages are gone
from `package.json`. The Blender pipeline that produced the models lives in
`tools/blender/`, untracked. See `docs/PHOTOGRAPHY.md` for the route that
replaced it.

**The motion system is live and separate**: scroll reveals (`Reveal`), 3D card
tilt (`useTilt`), hero parallax and counting figures, all in
`styles/motion.css` with one `prefers-reduced-motion` block that switches the
lot off. See `frontend/README.md` for the rules.

## Dependencies

Frontend:

- Runtime: React 19 and React DOM 19
- Styling: Tailwind CSS v4 with the `@tailwindcss/vite` plugin
- Build tooling: Vite 8, TypeScript 5.7, `@vitejs/plugin-react`
- Formatting: **do not run `pnpm format`.** The pinned oxfmt (0.2.0) drops the
  separator inside inline type literals, turning `{ top: number; step: number }`
  into `{ top: number step: number }` — 27 syntax errors across the workspace,
  and the build stops. It also rewrites all 158 files from the codebase's
  single quotes to double, and takes no configuration: there is no flag, no
  `.oxfmtrc.json` and no `.prettierrc` it will read. Format by hand to match
  the file you are in until the pin moves to a version that round-trips this
  code. `.figma/make/format` calls the same script, so the harness hook is
  the same hazard

There is deliberately **no router library** — see `src/app/router.tsx`.

Backend: Express 5, `pg` and `zod`, and nothing else. Node runs the
TypeScript directly with `--experimental-strip-types`, so there is no build
step — which also means no enums and no constructor parameter properties,
because both emit runtime code that type stripping refuses.

## Styling

Tailwind CSS v4 via the `@tailwindcss/vite` plugin. `src/styles/index.css`
imports Tailwind with `@import 'tailwindcss';`, then the design tokens from
`./tokens.css`. Global CSS and Tailwind v4 theme customization go in those two
files. This scaffold does not need a Tailwind config file or PostCSS config.

`src/main.tsx` imports `src/styles/index.css`, so global font wiring belongs
there. Keep CSS `@import` statements first, then `@font-face` rules and
font-family defaults.

Pages are styled with **inline `style` objects** reading CSS custom properties
(`var(--ink)`, `var(--gold-gradient)`), inherited from the Figma Make export.
Match that idiom when editing an existing page; Tailwind classes are fine in
new components.

The header is fixed, so a page clears it with `paddingTop: 'var(--nav-h)'`
rather than a number: `--nav-h` and `--nav-logo-h` (plus their `-scrolled`
pairs) size the bar and the logo together, and the phone overrides in
`responsive.css` move the header and all nine pages in one step.

## Code quality

- Use double quotes for strings containing apostrophes (`"We're here to help"`),
  or escape them in single-quoted strings. An unescaped apostrophe in a
  single-quoted string breaks the build.
- Ensure JSX tags are closed and braces are balanced.
- Export components as default exports.
- Import with the `@/` alias, not long relative chains.
- Run `pnpm typecheck` before declaring frontend work finished.

## Adding a page

1. Add an entry to `src/app/routes.ts`.
2. Create the component in `src/pages/`.
3. Register it in `pageComponents` in `src/app/App.tsx` — TypeScript fails the
   build if you forget.
4. Add it to `mainNav` in `src/config/site.ts` if it belongs in the header.
