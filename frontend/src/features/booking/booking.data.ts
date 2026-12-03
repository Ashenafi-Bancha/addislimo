import { vehicleClasses } from '@/data/vehicle-classes'
import type { ServiceOption, VehicleOption } from '@/types'

/**
 * Options offered by the five-step booking wizard.
 *
 * These will come from `GET /services` and `GET /vehicles` once the API
 * exists; the shapes already match `src/types`.
 */

export const stepLabels = ['Service', 'Route', 'Schedule', 'Details', 'Confirm']

export const serviceOptions: ServiceOption[] = [
  { id: 'airport', label: 'Airport Transfer', desc: 'Bole International to your hotel or Airbnb' },
  { id: 'city', label: 'Point-to-Point', desc: 'Direct transfer between two points in the city' },
  { id: 'hourly', label: 'Hourly Service', desc: 'A driver at your disposal, by the hour or the day' },
  { id: 'corporate', label: 'Executive / Corporate', desc: 'Business and organizational travel' },
  { id: 'diplomatic', label: 'Diplomatic & Embassy', desc: 'Embassy, mission and delegation travel' },
  { id: 'city-tour', label: 'City Tour', desc: 'Guided tour across the capital’s districts' },
  { id: 'summit', label: 'Summit & Conference', desc: 'AU, ECA, AICC and UNECA venue transfers' },
  { id: 'expat', label: 'Expat Transport', desc: 'Standing arrangements for residents in Addis' },
  { id: 'wedding', label: 'Wedding', desc: 'Bridal party, family and guest transport' },
  { id: 'prom', label: 'Prom', desc: 'Prom and graduation night transport' },
]

/**
 * The classes offered in step 4, read from the class list rather than listed
 * again here.
 *
 * It used to derive them from the fleet, back when one card meant one class.
 * The client's photographs ended that: ten cars, several sharing a class, so
 * deriving from the fleet would ask a customer to choose between two Land
 * Cruisers at the same price. The class list is the one with the prices, so
 * it is the one step 4 reads.
 *
 * The emoji are a stand-in until the client supplies photography framed for a
 * choice tile; the fleet's own images are cut for a wide card.
 */
export const vehicleOptions: VehicleOption[] = vehicleClasses.map(
  ({ id, label, capacity, img, note }) => ({ id, label, capacity, img, note }),
)
