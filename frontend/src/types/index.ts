/**
 * Domain types shared across features.
 *
 * These deliberately mirror the shape the Express API will return, so that
 * swapping the mock data under `src/data` and `src/features` for real `fetch`
 * calls is a change of source, not a change of type.
 */

/**
 * Services the client sells, per their service document. `city-tour`, `summit`
 * and `expat` come from page 2; `wedding` and `prom` are separate entries under
 * "other service" on page 5.
 */
export type ServiceId =
  | 'airport'
  | 'city'
  | 'hourly'
  | 'corporate'
  | 'diplomatic'
  | 'city-tour'
  | 'summit'
  | 'expat'
  | 'wedding'
  | 'prom'

export type VehicleClassId =
  | 'sedan'
  | 'suv'
  | 'luxury'
  | 'van'
  | 'limousine'
  | 'coach'

export type BookingStatus =
  | 'Pending'
  | 'Confirmed'
  | 'Assigned'
  | 'Driver En Route'
  | 'In Progress'
  | 'Completed'
  | 'Cancelled'

/** A service the customer can pick in step 1 of the booking flow. */
export interface ServiceOption {
  id: ServiceId
  label: string
  desc: string
}

/** A vehicle class the customer can pick in step 4 of the booking flow. */
export interface VehicleOption {
  id: VehicleClassId
  label: string
  /** Passenger range, e.g. `'1–3'`. */
  capacity: string
  /** Emoji stand-in until the client supplies fleet photography. */
  img: string
  note: string
}

/**
 * A fleet card on the marketing pages.
 *
 * `classId` is what a visitor books when they choose this card, which is what
 * ties the showcase to the wizard: the site once showed three vehicles while
 * the wizard sold four, so the most expensive class was invisible.
 *
 * A card is one car; a class is one price. Several cards share a class, which
 * is why the two ids are separate.
 */
export interface Vehicle {
  /** This car's own id, e.g. `land-cruiser-prado`. */
  id: string
  /** The class it books, and is priced as. */
  classId: VehicleClassId
  name: string
  capacity: string
  luggage: string
  desc: string
  /** What it suits, in three or four words. */
  note: string
  img: string
}

/** Everything the booking wizard collects before it is sent to the API. */
export interface BookingDraft {
  service: ServiceId | ''
  pickup: string
  destination: string
  date: string
  time: string
  passengers: string
  luggage: string
  vehicle: VehicleClassId | ''
  firstName: string
  lastName: string
  email: string
  phone: string
  notes: string
}

/** A booking as the API will return it. */
export interface Booking {
  /** Human-facing reference, e.g. `AL-XK9281`. */
  id: string
  customerName: string
  customerEmail: string
  customerPhone: string
  serviceId: ServiceId
  pickup: string
  destination: string
  /** ISO timestamp of the scheduled pickup. */
  scheduledAt: string
  /** ISO timestamp of when the booking was made. */
  createdAt: string
  passengers: number
  luggage: number
  /** The class the customer picked, before dispatch chooses an actual car. */
  vehicleClass: VehicleClassId | null
  /** Fleet partner fulfilling the trip. `null` until dispatch gives it to one. */
  partnerId: string | null
  /** `null` until dispatch assigns one. */
  driverId: string | null
  vehicleId: string | null
  /** Gross booking value in ETB. */
  amount: number
  /**
   * Addis Limo's cut in ETB, fixed when the booking was priced. Changing the
   * default commission rate later does not rewrite it.
   */
  commission: number
  /** The rate the commission was worked out at, kept for the audit trail. */
  commissionRate: number
  status: BookingStatus
  notes?: string
  /** How the request arrived. */
  source?: 'website' | 'whatsapp' | 'phone' | 'email' | 'admin'
  cancelledReason?: string | null
  updatedAt?: string
  completedAt?: string | null
}

/** A partner hotel, airline or fleet operator shown as social proof. */
export interface Partner {
  name: string
  sub: string
  logo: string | null
}
