import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from 'react'
import type { ReactNode } from 'react'
import { DEFAULT_PAGE, hrefFor, pageFromHash, routes, type Page } from './routes'
import { site } from '@/config/site'
import { t, useLang } from '@/features/i18n'

/**
 * A deliberately small hash router.
 *
 * The app started life as `useState<Page>` inside `App`, which meant no
 * shareable URLs and no back button. This keeps that simplicity (no extra
 * dependency, no nested route trees) while giving every page a real address
 * like `#/booking`. If the app ever grows nested or parameterised routes,
 * swap this file for `react-router-dom` — nothing outside it knows how
 * navigation is implemented, because everything goes through `useRouter()`.
 */

interface RouterValue {
  page: Page
  navigate: (page: Page) => void
  hrefFor: (page: Page) => string
  /**
   * The page a reader came from, when they got here by moving through the
   * site. `undefined` on a page opened cold from a pasted link or a search
   * result, which is the case the back control has to handle.
   */
  previousPage: Page | undefined
  /** Step back where that means somewhere on this site; otherwise go home. */
  back: () => void
}

const RouterContext = createContext<RouterValue | null>(null)

/**
 * Accepts plain path addresses such as `/admin` or `/booking` by moving them
 * into the hash (`/#/admin`) before the first render, so a typed or shared
 * link without the `#` still opens the right page. The host already serves
 * `index.html` for every path (see `vercel.json` and `server.mjs`).
 * `replaceState` keeps the back button from returning to the bare path.
 */
function adoptPathAddress() {
  if (window.location.hash) return
  const base = import.meta.env.BASE_URL.replace(/\/+$/, '')
  const path = window.location.pathname.slice(base.length).replace(/\/+$/, '')
  if (!path || path === '/') return
  const known = (Object.keys(routes) as Page[]).some((id) => routes[id].path === path)
  if (!known) return
  window.history.replaceState(null, '', `${base}/${window.location.search}#${path}`)
}

function currentPage(): Page {
  if (typeof window === 'undefined') return DEFAULT_PAGE
  adoptPathAddress()
  return pageFromHash(window.location.hash)
}

export function RouterProvider({ children }: { children: ReactNode }) {
  const [page, setPage] = useState<Page>(currentPage)
  const [previousPage, setPreviousPage] = useState<Page | undefined>(undefined)

  /**
   * The pages behind this one, newest last.
   *
   * The browser's own history is longer than this and is not ours to read:
   * it may begin on another site entirely, so `history.back()` from a page
   * opened by a pasted link would leave Addis Limo. This records only the
   * steps taken inside the app, so the back control knows whether there is
   * anywhere of ours to return to.
   */
  const trail = useRef<Page[]>([])
  const pageRef = useRef<Page>(page)

  // The hash is the source of truth: back/forward and pasted links both work.
  // All the bookkeeping happens here rather than in `navigate`, because the
  // browser's own back and forward buttons arrive this way too.
  useEffect(() => {
    const onHashChange = () => {
      const next = currentPage()
      const from = pageRef.current
      if (next === from) return

      if (trail.current[trail.current.length - 1] === next) {
        trail.current.pop() // stepped back
      } else {
        trail.current.push(from) // moved on to somewhere new
      }

      pageRef.current = next
      setPage(next)
      setPreviousPage(trail.current[trail.current.length - 1])
    }
    window.addEventListener('hashchange', onHashChange)
    return () => window.removeEventListener('hashchange', onHashChange)
  }, [])

  const lang = useLang()
  useEffect(() => {
    const title = t(routes[page].title)
    document.title = `${title} · ${site.name}`
  }, [page, lang])

  const navigate = useCallback((next: Page) => {
    const href = hrefFor(next)
    if (window.location.hash === href) {
      // Same page requested (e.g. logo click while already home): no history
      // entry, but still honour the scroll-to-top the user expects.
      window.scrollTo({ top: 0, behavior: 'smooth' })
      return
    }
    window.location.hash = href
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }, [])

  /**
   * Back goes back, so forward still works and the trail unwinds properly.
   * With nothing of ours behind this page — a pasted link, a search result —
   * home is the honest destination rather than whatever site came before.
   */
  const back = useCallback(() => {
    if (trail.current.length > 0) window.history.back()
    else navigate(DEFAULT_PAGE)
  }, [navigate])

  const value = useMemo<RouterValue>(
    () => ({ page, navigate, hrefFor, previousPage, back }),
    [page, navigate, previousPage, back],
  )

  return <RouterContext.Provider value={value}>{children}</RouterContext.Provider>
}

export function useRouter(): RouterValue {
  const value = useContext(RouterContext)
  if (!value) throw new Error('useRouter must be used inside <RouterProvider>')
  return value
}

/** Convenience hook for components that only need to move the user around. */
export function useNavigate(): (page: Page) => void {
  return useRouter().navigate
}
