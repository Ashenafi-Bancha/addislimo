import promHero from '@/assets/images/services/prom.webp'
import weddingHero from '@/assets/images/services/wedding.webp'
import type { Page } from '@/app/routes'
import type { Category } from './destinations'
import type { ServiceId, VehicleClassId } from '@/types'

/**
 * The full service catalogue rendered on the Services page.
 *
 * Every entry maps to a heading in the client's service document ("Addis limo
 * service", Canva, Aug 2026): the four transport services on page 2, the
 * corporate section on page 3, the tour categories on pages 3–5, and the five
 * items under "other service" on page 5.
 */

export interface CatalogService {
  /** Its own address, `#/services/<slug>`. */
  slug: string
  /** Which service a booking started from this page begins as. */
  serviceId: ServiceId
  title: string
  tagline: string
  /** A paragraph for the detail page; the cards show the tagline instead. */
  intro: string
  img: string
  features: string[]
  /**
   * The page the card's button goes to. The detail page is reached through
   * the header menu and the card's title, so this stays what it was: the
   * fastest route to actually booking the thing.
   */
  page: Page
  cta: string
  /**
   * The richer content this service owns, shown on its detail page.
   *
   * `placeGroup` is a tab id in `data/airport.ts`, or `corporate`, which is
   * built from the venue list in `data/corporate.ts` so the client edits it
   * in one place rather than two. `categories` are Explore Addis categories.
   * `fleetClasses` shows the cars of those classes, for the services where
   * the car is the thing being chosen.
   */
  showcase?: {
    placeGroup?: string
    categories?: Category[]
    fleetClasses?: VehicleClassId[]
  }
}

export const serviceCatalog: CatalogService[] = [
  {
    // Document p.2 — "Airport transfer hotel/Airbnb"
    slug: 'airport-transfer',
    serviceId: 'airport',
    title: 'Airport Transfer: Hotel & Airbnb',
    intro:
      'Met at arrivals at Bole International and driven to your hotel, your Airbnb or any address in the city. The chauffeur tracks the flight, so a delay on the runway is not a car that has given up waiting.',
    tagline: 'Arrive in Addis with confidence.',
    img: 'https://images.unsplash.com/photo-1504150558240-0b4fd8946624?w=800&h=500&fit=crop&auto=format',
    features: ['Bole International pickup', 'Meet & greet at arrivals', 'Sheraton, Hilton, Hyatt', 'Continental, Skylight, Ramada', 'Best Western', 'Any Airbnb or residence'],
    page: 'airport',
    cta: 'Book Airport Transfer',
    showcase: { placeGroup: 'hotels' },
  },
  {
    // Document p.2 — "City tour"
    slug: 'city-tour',
    serviceId: 'city-tour',
    title: 'City Tour',
    intro:
      'The capital district by district, with a chauffeur who knows which road moves at which hour. Bole, Kazanchis, Piassa, Arat Kilo and Mexico, at your pace rather than a timetable.',
    tagline: 'See the capital, district by district.',
    img: 'https://images.unsplash.com/photo-1771350369025-47ef35c52e32?w=800&h=500&fit=crop&auto=format',
    features: ['Bole Main Road', 'Bole Edna Mall Road', 'Kazanchis', '4 Kilo Bet Mengist', 'Piassa & Adwa', 'Mexico Bank Skyscrapers'],
    page: 'explore',
    cta: 'Plan a City Tour',
    showcase: { placeGroup: 'city-tour' },
  },
  {
    // Document p.2 — "Summit"
    slug: 'summit-conference',
    serviceId: 'summit',
    title: 'Summit & Conference',
    intro:
      'Addis hosts the African Union, the UN Economic Commission for Africa and the conferences around them. Delegation transfers run to the summit clock, with several vehicles coordinated as one.',
    tagline: 'Delegation transport, on the summit clock.',
    img: 'https://images.unsplash.com/photo-1503365194569-df4e1d04cec1?w=800&h=500&fit=crop&auto=format',
    features: ['African Union Headquarters', 'ECA Conference Center', 'Addis International Convention Center', 'UNECA Conference Center', 'Multi-vehicle coordination', 'Priority scheduling'],
    page: 'corporate',
    cta: 'Request Summit Transport',
    showcase: { placeGroup: 'summit' },
  },
  {
    // Document p.2 — "EXpats"
    slug: 'expat-transport',
    serviceId: 'expat',
    title: 'Expat Transport',
    intro:
      'A standing arrangement for living here rather than visiting: the school run, the office, the weekly shop. The same chauffeur, so your family is not explaining the route to a stranger each week.',
    tagline: 'A standing driver for life in Addis.',
    img: 'https://images.unsplash.com/photo-1570019112093-f46196e5e474?w=800&h=500&fit=crop&auto=format',
    features: ['Bole', 'Wello Sefer', 'Old Airport Sarbet', 'Kazanchis', 'CMC', 'Standing or ad-hoc arrangements'],
    page: 'booking',
    cta: 'Arrange Expat Transport',
    showcase: { placeGroup: 'expats' },
  },
  {
    // Document p.3 — "Executive & Corporate Services"
    slug: 'executive-corporate',
    serviceId: 'corporate',
    title: 'Executive & Corporate',
    intro:
      'An account rather than a series of bookings: monthly invoicing, priority scheduling and one desk that knows your organisation. Used by businesses, embassies and NGOs in Addis.',
    tagline: 'Executive travel, without the friction.',
    img: 'https://images.unsplash.com/photo-1530521954074-e64f6810b32d?w=800&h=500&fit=crop&auto=format',
    features: ['Account management', 'Monthly invoicing', 'Priority scheduling', 'Multi-passenger coordination', 'Conference transfers', 'NGO & embassy service'],
    page: 'corporate',
    cta: 'Request Corporate Service',
    showcase: { placeGroup: 'corporate' },
  },
  {
    // Document pp.3–5 — the tour categories, gathered under one entry
    slug: 'tours-experiences',
    serviceId: 'city-tour',
    title: 'Tours & Experiences',
    intro:
      'From Lucy at the National Museum to coffee at Tomoca, by way of the parks, the markets and the hills above the city. Choose what you want to see and we handle the route, the timing and the waiting.',
    tagline: 'Museums, parks, hiking, markets, food.',
    img: 'https://images.unsplash.com/photo-1771350386143-20e64673331e?w=800&h=500&fit=crop&auto=format',
    features: ['Museums & historical landmarks', 'Parks & hiking', 'Authentic shopping & malls', 'Family activities', 'Architecture & entertainment', 'Cultural restaurants, food & drink'],
    page: 'explore',
    cta: 'Explore Addis',
    showcase: {
      categories: ['museums', 'parks', 'hiking', 'shopping', 'family', 'malls',
        'architecture', 'entertainment', 'restaurants', 'food'],
    },
  },
  {
    // Document p.5 — "other service"
    slug: 'point-to-point',
    serviceId: 'city',
    title: 'Point-to-Point City Transfers',
    intro:
      'One address to another, at a price agreed before you travel. For a meeting across town where a taxi you have to find afterwards is the part that goes wrong.',
    tagline: 'Direct. Precise. Reliable.',
    img: 'https://images.unsplash.com/photo-1771350368994-9d87f0d8431f?w=800&h=500&fit=crop&auto=format',
    features: ['Direct transport between two points', 'Meeting to meeting', 'City-wide coverage', 'Fixed transparent pricing', 'On-demand or pre-booked', 'Executive chauffeur'],
    page: 'booking',
    cta: 'Book City Transfer',
    showcase: { placeGroup: 'city-areas' },
  },
  {
    // Document p.5 — "other service"
    slug: 'hourly-service',
    serviceId: 'hourly',
    title: 'Hourly Service',
    intro:
      'The car and the chauffeur stay with you, by the hour or the full day. Meetings, errands and the stops you did not plan, without rebooking between each one.',
    tagline: 'A driver at your disposal.',
    img: 'https://images.unsplash.com/photo-1782225601955-a2a39cef7df1?w=800&h=500&fit=crop&auto=format',
    features: ['By the hour or the full day', 'Driver stays with you', 'Multiple stops', 'Dedicated vehicle', 'Business meetings', 'Events & shopping'],
    page: 'booking',
    cta: 'Book Hourly Service',
    showcase: { fleetClasses: ['sedan', 'suv', 'luxury', 'van'] },
  },
  {
    // Document p.5 — "other service"
    slug: 'diplomatic-embassy',
    serviceId: 'diplomatic',
    title: 'Diplomatic & Embassy Transport',
    intro:
      'Transport for missions, embassies and visiting delegations: vetted chauffeurs, discretion as a working habit, and scheduling that holds when the day runs late.',
    tagline: 'Discreet transport for missions and delegations.',
    img: 'https://images.unsplash.com/photo-1734865934450-719ef6f59a37?w=800&h=500&fit=crop&auto=format',
    features: ['Embassy and mission travel', 'Discreet and professional', 'Reliable scheduling', 'Airport transfers', 'Delegation support', 'Confidentiality assured'],
    page: 'booking',
    cta: 'Request Diplomatic Service',
    showcase: { placeGroup: 'diplomatic' },
  },
  {
    // Document p.5 — "other service"
    slug: 'wedding',
    serviceId: 'wedding',
    title: 'Wedding',
    intro:
      'The couple, the families and the guests, moved between venues on a day with no room for a car that is late. Decorated premium vehicles and a coordinator who holds the timings.',
    tagline: 'Elegant transport for the day that matters.',
    img: weddingHero,
    features: ['Bride and groom vehicle', 'Guest and family transfers', 'Decorated premium vehicles', 'Venue-to-venue coordination', 'Photography stops', 'Group scheduling'],
    page: 'booking',
    cta: 'Plan Wedding Transport',
    showcase: { fleetClasses: ['limousine', 'luxury', 'coach'] },
  },
  {
    // Document p.5 — "other service"
    slug: 'prom',
    serviceId: 'prom',
    title: 'Prom',
    intro:
      'Prom and graduation nights, arranged by parents and driven by vetted chauffeurs. Fixed pick-up and return times, so everyone knows when the evening ends.',
    tagline: 'Arrive at prom in style.',
    img: promHero,
    features: ['Prom and graduation nights', 'Group bookings', 'Premium vehicle classes', 'Parent-arranged reservations', 'Fixed pick-up and return times', 'Vetted chauffeurs'],
    page: 'booking',
    cta: 'Book Prom Transport',
    showcase: { fleetClasses: ['limousine', 'coach'] },
  },
]

/** Looked up by the slug in the address, for the service detail page. */
export const serviceBySlug = new Map(serviceCatalog.map((s) => [s.slug, s]))
