import { lazy, Suspense } from 'react'
import SiteLayout from '@/components/layout/SiteLayout'
import About from '@/pages/About'
import AirportTransfer from '@/pages/AirportTransfer'
import Booking from '@/pages/Booking'
import Confirmation from '@/pages/Confirmation'
import Contact from '@/pages/Contact'
import Corporate from '@/pages/Corporate'
import ExploreAddis from '@/pages/ExploreAddis'
import Home from '@/pages/Home'
import ServiceDetail from '@/pages/ServiceDetail'
import Fleet from '@/pages/Fleet'
import Services from '@/pages/Services'
import { useLang } from '@/features/i18n'
import { useRouter } from './router'
import { routes, type Page } from './routes'

/** `null` is allowed so a guarded page can render nothing while it redirects. */
type PageComponent = (props: { navigate: (page: Page) => void }) => React.ReactElement | null

// The operations console is staff-only, so visitors never download it.
const AdminDashboard = lazy(() => import('@/pages/AdminDashboard')) as unknown as PageComponent
const AdminLogin = lazy(() => import('@/pages/AdminLogin')) as unknown as PageComponent

/**
 * Every page id maps to exactly one component. `routes.ts` decides the URL and
 * whether the site chrome is drawn; this map only decides what renders.
 */
const pageComponents: Record<Page, PageComponent> = {
  home: Home,
  services: Services,
  fleet: Fleet,
  airport: AirportTransfer,
  explore: ExploreAddis,
  corporate: Corporate,
  booking: Booking,
  about: About,
  contact: Contact,
  confirmation: Confirmation,
  // Every service route renders one component, which reads the page id to
  // decide which service it is showing.
  'service-airport-transfer': ServiceDetail,
  'service-city-tour': ServiceDetail,
  'service-summit-conference': ServiceDetail,
  'service-expat-transport': ServiceDetail,
  'service-executive-corporate': ServiceDetail,
  'service-tours-experiences': ServiceDetail,
  'service-point-to-point': ServiceDetail,
  'service-hourly-service': ServiceDetail,
  'service-diplomatic-embassy': ServiceDetail,
  'service-wedding': ServiceDetail,
  'service-prom': ServiceDetail,
  'admin-login': AdminLogin,
  // The console reads the current page itself to pick a section.
  admin: AdminDashboard,
  'admin-bookings': AdminDashboard,
  'admin-partners': AdminDashboard,
  'admin-fleet': AdminDashboard,
  'admin-customers': AdminDashboard,
  'admin-finance': AdminDashboard,
  'admin-content': AdminDashboard,
  'admin-settings': AdminDashboard,
}

export default function App() {
  const { page, navigate } = useRouter()
  // Subscribing here re-renders the whole tree when the language changes, so
  // every `t()` call below picks it up (see `features/i18n/lang.ts`).
  useLang()
  const Page = pageComponents[page]

  return (
    <SiteLayout chrome={routes[page].chrome} page={page} navigate={navigate}>
      <Suspense fallback={null}>
        <Page navigate={navigate} />
      </Suspense>
    </SiteLayout>
  )
}
