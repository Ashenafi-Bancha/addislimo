import type { Vehicle } from '@/types'

const images = import.meta.glob('../assets/images/fleet/*.webp', {
  eager: true,
  import: 'default',
}) as Record<string, string>

/** `../assets/images/fleet/range-rover.webp` → `range-rover`. */
const photo = (slug: string): string =>
  images[`../assets/images/fleet/${slug}.webp`] ?? ''

/**
 * The cars themselves, photographed by the client.
 *
 * Each belongs to a bookable class in `vehicle-classes.ts`, which is what the
 * "Book this vehicle" button pre-selects. A class is the thing with a price;
 * a vehicle is the thing with a photograph, and several vehicles can share a
 * class — the Land Cruiser and the Prado are both Premium SUVs.
 *
 * Ordered as a customer would consider them: the everyday executive work
 * first, then the larger vehicles, then the occasion cars.
 */
export const fleet: Vehicle[] = [
  {
    id: 'mercedes-s-class',
    classId: 'sedan',
    name: 'Mercedes-Benz S-Class',
    capacity: '1–3',
    luggage: '2 bags',
    note: 'Premium comfort',
    desc: 'The executive sedan: quiet, understated and the easiest car in the fleet to arrive in.',
    img: photo('mercedes-s-class'),
  },
  {
    id: 'land-cruiser',
    classId: 'suv',
    name: 'Toyota Land Cruiser',
    capacity: '1–4',
    luggage: '3 bags',
    note: 'Spacious & commanding',
    desc: 'The vehicle Addis runs on, and the one that takes any road in the city without complaint.',
    img: photo('land-cruiser'),
  },
  {
    id: 'land-cruiser-prado',
    classId: 'suv',
    name: 'Land Cruiser Prado',
    capacity: '1–4',
    luggage: '3 bags',
    note: 'Spacious & commanding',
    desc: 'A little lighter than the Land Cruiser, and just as sure on an unmade road out of town.',
    img: photo('land-cruiser-prado'),
  },
  {
    id: 'range-rover',
    classId: 'luxury',
    name: 'Range Rover',
    capacity: '1–4',
    luggage: '3 bags',
    note: 'Top-tier comfort',
    desc: 'The highest specification we run. For delegations, VIP arrivals and anyone who should be seen arriving.',
    img: photo('range-rover'),
  },
  {
    id: 'executive-signature',
    classId: 'luxury',
    name: 'Executive Signature SUV',
    capacity: '1–4',
    luggage: '3 bags',
    note: 'Top-tier comfort',
    desc: 'A full-size luxury SUV with the cabin of a lounge, for long days and longer meetings.',
    img: photo('executive-signature'),
  },
  {
    id: 'hiace',
    classId: 'van',
    name: 'Toyota Hiace',
    capacity: '5–7',
    luggage: '5+ bags',
    note: 'Groups & delegations',
    desc: 'The working van of the fleet: a family with luggage, or a delegation moving together.',
    img: photo('hiace'),
  },
  {
    id: 'coaster',
    classId: 'coach',
    name: 'Toyota Coaster',
    capacity: '15–28',
    luggage: 'Hold storage',
    note: 'Large groups & tours',
    desc: 'A coach for conference parties, wedding guests and tour groups that will not fit in vans.',
    img: photo('coaster'),
  },
  {
    id: 'lincoln-stretch-limousine',
    classId: 'limousine',
    name: 'Lincoln Stretch Limousine',
    capacity: '6–8',
    luggage: '3 bags',
    note: 'Weddings & occasions',
    desc: 'The classic stretch limousine, for a wedding party or an evening that should feel like one.',
    img: photo('lincoln-stretch-limousine'),
  },
  {
    id: 'chrysler-300-limousine',
    classId: 'limousine',
    name: 'Chrysler 300 Limousine',
    capacity: '6–8',
    luggage: '3 bags',
    note: 'Weddings & occasions',
    desc: 'A modern stretch with a lit interior, popular for weddings and graduation nights.',
    img: photo('chrysler-300-limousine'),
  },
  {
    id: 'hummer-limousine',
    classId: 'limousine',
    name: 'Hummer Limousine',
    capacity: '8–10',
    luggage: '3 bags',
    note: 'Weddings & occasions',
    desc: 'The largest car we run, and the one nobody at the venue misses arriving.',
    img: photo('hummer-limousine'),
  },
]
