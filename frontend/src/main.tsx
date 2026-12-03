import React from 'react'
import ReactDOM from 'react-dom/client'
import { contentActions } from '@/features/cms'
import App from '@/app/App'
import { RouterProvider } from '@/app/router'
import '@/styles/index.css'

/**
 * Marks the document as able to animate. Scroll reveals hide themselves only
 * under this class, so if the bundle fails to load or is blocked, the page
 * still renders every section rather than a column of blank space.
 */
document.documentElement.classList.add('motion-ready')

/**
 * Fetch whatever the client has published, without waiting for it.
 *
 * The page renders immediately from the content compiled into the bundle,
 * which is a complete and correct site; the server's copy replaces it a
 * moment later if there is one. Blocking the first paint on a network call
 * would trade a working page for a blank one, and the usual case is that
 * nothing has been edited at all.
 */
void contentActions.load()

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <RouterProvider>
      <App />
    </RouterProvider>
  </React.StrictMode>,
)
