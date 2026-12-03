import type { VehicleClassId, VehicleOption } from '@/types'

/**
 * The classes a customer books, and what each one is priced against.
 *
 * A class is not a car. The fleet in `fleet.ts` holds the actual vehicles —
 * the Mercedes, the two Land Cruisers, the three limousines — and each one
 * belongs to a class here. Pricing, seat limits and the wizard's step 4 all
 * work on classes; the photographs work on vehicles.
 *
 * The two at the bottom arrived with the client's fleet photographs, and the
 * gap they filled is worth naming: a company called Addis Limo had no
 * limousine class, and nothing that seated more than seven. Three stretch
 * limousines and a twenty-seat Coaster could be photographed but not booked.
 *
 * The seat ranges are read off the cars. What those two classes cost is the
 * one invented figure in the catalogue: the multipliers live in
 * `backend/src/db/seed.ts` and the client still needs to confirm them.
 */
export interface VehicleClass extends VehicleOption {
  seatsMin: number
  seatsMax: number
}

export const vehicleClasses: VehicleClass[] = [
  {
    id: 'sedan',
    label: 'Executive Sedan',
    capacity: '1–3',
    img: '🚗',
    note: 'Premium comfort',
    seatsMin: 1,
    seatsMax: 3,
  },
  {
    id: 'suv',
    label: 'Premium SUV',
    capacity: '1–4',
    img: '🚙',
    note: 'Spacious & commanding',
    seatsMin: 1,
    seatsMax: 4,
  },
  {
    id: 'luxury',
    label: 'Luxury SUV',
    capacity: '1–4',
    img: '🚙',
    note: 'Top-tier comfort',
    seatsMin: 1,
    seatsMax: 4,
  },
  {
    id: 'van',
    label: 'Business Van',
    capacity: '5–7',
    img: '🚐',
    note: 'Groups & delegations',
    seatsMin: 5,
    seatsMax: 7,
  },
  {
    id: 'limousine',
    label: 'Stretch Limousine',
    capacity: '6–10',
    img: '🚘',
    note: 'Weddings & occasions',
    seatsMin: 6,
    seatsMax: 10,
  },
  {
    id: 'coach',
    label: 'Coach',
    capacity: '15–28',
    img: '🚌',
    note: 'Large groups & tours',
    seatsMin: 15,
    seatsMax: 28,
  },
]

export const classById = new Map<VehicleClassId, VehicleClass>(
  vehicleClasses.map((c) => [c.id, c]),
)
