import type { ServiceId, VehicleClassId } from '@/types'

/**
 * What the reader had chosen before they reached the booking form.
 *
 * Pressing "Book a Ride" on the Sheraton card should not then ask which
 * service and where to. There is no router library to carry state in the URL
 * — see `app/router.tsx` — so the intent is handed over in a module variable
 * and taken once by the wizard on mount.
 *
 * Taken, not read: a second visit to the booking page is a fresh booking, and
 * nobody should find last week's hotel already in the box. The same reason it
 * is not in storage.
 */

export interface BookingIntent {
  serviceId?: ServiceId
  pickup?: string
  destination?: string
  vehicleClass?: VehicleClassId
}

let pending: BookingIntent | null = null

export function setBookingIntent(intent: BookingIntent): void {
  pending = intent
}

/** Returns the intent and forgets it. */
export function takeBookingIntent(): BookingIntent | null {
  const intent = pending
  pending = null
  return intent
}
