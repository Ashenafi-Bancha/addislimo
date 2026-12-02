import type { Vehicle } from '@/types'

/**
 * The fleet, as shown on the marketing pages.
 *
 * One entry per bookable vehicle class, and the `id` is that class. The site
 * showed three of these while the booking wizard sold four, so the Luxury SUV
 * — the most expensive class on the price list — could be bought but never
 * seen. Keeping the two lists as one list is what stops that happening again:
 * `features/booking/booking.data.ts` reads its options from here.
 *
 * Photography is still placeholder Unsplash imagery. These three cards are
 * the highest-value photographs the client could supply, because a passenger
 * choosing a car is looking at exactly this.
 */
export const fleet: Vehicle[] = [
  {
    id: 'sedan',
    name: 'Executive Sedan',
    capacity: '1–3',
    luggage: '2 bags',
    note: 'Premium comfort',
    desc: 'Premium comfort for executives and couples.',
    img: 'https://images.unsplash.com/photo-1570019112093-f46196e5e474?w=800&h=500&fit=crop&auto=format',
  },
  {
    id: 'suv',
    name: 'Premium SUV',
    capacity: '1–4',
    luggage: '3 bags',
    note: 'Spacious & commanding',
    desc: 'Spacious and commanding for families and small groups.',
    img: 'https://images.unsplash.com/photo-1782225601955-a2a39cef7df1?w=800&h=500&fit=crop&auto=format',
  },
  {
    id: 'luxury',
    name: 'Luxury SUV',
    capacity: '1–4',
    luggage: '3 bags',
    note: 'Top-tier comfort',
    desc: 'The highest specification we run, for delegations and VIP arrivals.',
    img: 'https://images.unsplash.com/photo-1723242581089-48fc37043796?w=800&h=500&fit=crop&auto=format',
  },
  {
    id: 'van',
    name: 'Business Van',
    capacity: '5–7',
    luggage: '5+ bags',
    note: 'Groups & delegations',
    desc: 'Ideal for delegations, groups and conference transfers.',
    img: 'https://images.unsplash.com/photo-1723242581089-48fc37043796?w=800&h=500&fit=crop&auto=format',
  },
]
