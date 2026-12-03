import { useSyncExternalStore } from 'react'
import { isApiConfigured } from '@/config/env'
import { api, ApiError, endpoints } from '@/lib/api'
import { translateContent, useLang } from '@/features/i18n'
import { contentDefaults, type ContentKey, type SiteContent } from './content'
import published from './published.json'

/**
 * The website's editable content, in four layers, later ones winning:
 *
 *   1. `contentDefaults` — the copy in `src/data` and `src/config/site.ts`.
 *   2. `published.json` — content exported from the admin console and
 *      committed to the repository. How an edit reached visitors before the
 *      backend existed: export, commit, deploy.
 *   3. The server (`GET /content`), when `VITE_API_URL` is set. Public, so
 *      every visitor gets the client's edits, not just the browser that made
 *      them.
 *   4. Saved edits in this browser (localStorage).
 *
 * Which of the last two is doing the work depends on the build. With an API,
 * saving is `PUT /content/:key` and the result lands in layer 3, where
 * everyone sees it; layer 4 only holds a save that is still in flight. With
 * no API, layer 4 is the whole story and an edit lives in one browser until
 * it is exported and committed — which is why the editor says so.
 *
 * Nothing that reads content through `useContent` knows the difference.
 */

type Overrides = Partial<Record<ContentKey, unknown>>

const STORAGE_KEY = 'addislimo.content.v1'

const publishedLayer = published as Overrides

/** What `GET /content` last returned. Empty until it has. */
let server: Overrides = {}

function readLocal(): Overrides {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY)
    const parsed = raw ? JSON.parse(raw) : {}
    return parsed && typeof parsed === 'object' && !Array.isArray(parsed) ? parsed : {}
  } catch {
    return {}
  }
}

/**
 * A stored value only replaces the default when it has the same shape. Lists
 * replace wholesale (an emptied list stays empty); objects are merged over the
 * default, so a field added to the site later still has a value in content
 * saved before it existed.
 */
function resolve<K extends ContentKey>(key: K, layers: Overrides[]): SiteContent[K] {
  let value: unknown = contentDefaults[key]
  for (const layer of layers) {
    if (!(key in layer)) continue
    const next = layer[key]
    if (Array.isArray(value)) {
      if (Array.isArray(next)) value = next
    } else if (next && typeof next === 'object' && !Array.isArray(next)) {
      value = { ...(value as object), ...(next as object) }
    }
  }
  return value as SiteContent[K]
}

function build(local: Overrides): SiteContent {
  const keys = Object.keys(contentDefaults) as ContentKey[]
  return Object.fromEntries(
    keys.map((k) => [k, resolve(k, [publishedLayer, server, local])]),
  ) as unknown as SiteContent
}

let local: Overrides = typeof window === 'undefined' ? {} : readLocal()
let content: SiteContent = build(local)
const listeners = new Set<() => void>()

function commit(next: Overrides): SaveResult {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next))
  } catch (error) {
    const full = error instanceof DOMException && /quota/i.test(error.name + error.message)
    return {
      ok: false,
      error: full
        ? 'The browser has no room left for this change. Use smaller images, or image links instead of uploads.'
        : 'This browser is blocking saved data, so the change could not be kept.',
    }
  }
  local = next
  content = build(local)
  listeners.forEach((l) => l())
  return { ok: true }
}

function subscribe(listener: () => void) {
  listeners.add(listener)
  // An edit saved in the admin tab updates a public-site tab already open.
  const onStorage = (e: StorageEvent) => {
    if (e.key !== STORAGE_KEY) return
    local = readLocal()
    content = build(local)
    listener()
  }
  window.addEventListener('storage', onStorage)
  return () => {
    listeners.delete(listener)
    window.removeEventListener('storage', onStorage)
  }
}

/**
 * Read one content group, in the visitor's language. Re-renders when it is
 * edited, in any tab, and when the language changes.
 */
export function useContent<K extends ContentKey>(key: K): SiteContent[K] {
  useLang()
  return translateContent(useSyncExternalStore(subscribe, () => content[key], () => content[key]))
}

/** Read every group at once, untranslated, for the admin editor. */
export function useAllContent(): SiteContent {
  return useSyncExternalStore(subscribe, () => content, () => content)
}

export type SaveResult = { ok: true } | { ok: false; error: string }

/** Applies a new server layer and re-renders everything reading content. */
function applyServer(next: Overrides): void {
  server = next
  content = build(local)
  listeners.forEach((l) => l())
}

/**
 * Whether an edit, once saved, is live for everyone or only in this browser.
 * The editor says which, because "saved" means two different things.
 */
export const contentIsShared = isApiConfigured

export const contentActions = {
  /**
   * Loads what the client has published. Public, so the site calls it on
   * start-up rather than only the console.
   *
   * A failure is silent on purpose: the defaults and `published.json` are
   * already a complete, correct site, so an unreachable API should leave a
   * visitor reading the shipped copy rather than an error.
   */
  async load(): Promise<void> {
    if (!isApiConfigured) return
    try {
      const response = await api.get<{ content: Overrides }>(endpoints.content.all)
      const known = Object.fromEntries(
        Object.entries(response.content ?? {}).filter(([k]) => k in contentDefaults),
      ) as Overrides
      applyServer(known)
    } catch {
      /* Keep the shipped content. */
    }
  },

  async save<K extends ContentKey>(key: K, value: SiteContent[K]): Promise<SaveResult> {
    if (!isApiConfigured) return commit({ ...local, [key]: value })

    // Show it at once, then let the server have the last word.
    const optimistic = commit({ ...local, [key]: value })
    if (!optimistic.ok) return optimistic

    try {
      await api.put(endpoints.content.byKey(key), { value })
      // It belongs to everyone now, so it moves out of this browser's layer.
      const next = { ...local }
      delete next[key]
      applyServer({ ...server, [key]: value })
      return commit(next)
    } catch (error) {
      const previous = { ...local }
      delete previous[key]
      commit(previous)
      return {
        ok: false,
        error:
          error instanceof ApiError
            ? error.message
            : 'The change could not be saved. Check your connection and try again.',
      }
    }
  },

  /** Puts one group back to the published content. */
  async reset(key: ContentKey): Promise<SaveResult> {
    const next = { ...local }
    delete next[key]

    if (!isApiConfigured) return commit(next)

    try {
      await api.delete(endpoints.content.byKey(key))
      const nextServer = { ...server }
      delete nextServer[key]
      applyServer(nextServer)
      return commit(next)
    } catch (error) {
      // A group never saved to the server has nothing to delete, which is a
      // 404 and the outcome the admin asked for.
      if (error instanceof ApiError && error.status === 404) {
        applyServer(Object.fromEntries(Object.entries(server).filter(([k]) => k !== key)) as Overrides)
        return commit(next)
      }
      return {
        ok: false,
        error:
          error instanceof ApiError
            ? error.message
            : 'That could not be undone. Check your connection and try again.',
      }
    }
  },

  /** True when the group differs from what the code ships. */
  isEdited(key: ContentKey): boolean {
    return key in local || key in server
  },

  editedKeys(): ContentKey[] {
    return [...new Set([...Object.keys(server), ...Object.keys(local)])] as ContentKey[]
  },

  /**
   * Everything that differs from the code defaults, as the JSON that goes in
   * `features/cms/published.json`.
   */
  exportJson(): string {
    return JSON.stringify({ ...publishedLayer, ...local }, null, 2) + '\n'
  },

  /** Load an export into this browser. Unknown keys are ignored. */
  importJson(text: string): SaveResult {
    let parsed: unknown
    try {
      parsed = JSON.parse(text)
    } catch {
      return { ok: false, error: 'That file is not valid JSON.' }
    }
    if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) {
      return { ok: false, error: 'That file is not a content export.' }
    }
    const known = Object.fromEntries(
      Object.entries(parsed as Record<string, unknown>).filter(([k]) => k in contentDefaults),
    ) as Overrides
    if (Object.keys(known).length === 0) return { ok: false, error: 'That file holds no website content.' }
    return commit({ ...local, ...known })
  },
}
