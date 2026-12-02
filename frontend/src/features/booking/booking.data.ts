import { fleet } from '@/data/fleet'
import type { ServiceOption, VehicleClassId, VehicleOption } from '@/types'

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
 * The classes in step 4, read from the fleet rather than listed again.
 *
 * These two lists described the same four vehicles in two places, and drifted:
 * the fleet showed three while this sold four, so the Luxury SUV was bookable
 * and invisible. Deriving one from the other means a vehicle cannot be added
 * to the showcase without becoming bookable, or the reverse.
 *
 * The emoji are a stand-in until the client supplies photography; the fleet's
 * own images are framed for a wide card and would be cropped to nothing in a
 * choice tile.
 */
const CLASS_EMOJI: Record<VehicleClassId, string> = {
  sedan: '🚗',
  suv: '🚙',
  luxury: '🚙',
  van: '🚐',
}

export const vehicleOptions: VehicleOption[] = fleet.map((v) => ({
  id: v.id,
  label: v.name,
  capacity: v.capacity,
  img: CLASS_EMOJI[v.id] ?? '🚗',
  note: v.note,
}))
