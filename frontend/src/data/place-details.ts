import type { ServiceId } from '@/types'
import { getLang, t } from '@/features/i18n'
import { photoBySlug } from './place-photos'

/**
 * What the site knows about each place the airport service drives to.
 *
 * The lists themselves live in `airport.ts` and are editable in the admin as
 * plain names, which is deliberate: the client can add a hotel without a
 * developer, and it appears as a bookable card the moment they save. This
 * table adds what a name alone cannot carry — a photograph, the district, a
 * line of description — keyed by that exact name.
 *
 * A place with no entry here still renders and is still bookable; it just
 * shows its name and the button. That is the fallback the whole section is
 * designed around, because the alternative is a card that cannot exist until
 * someone writes a paragraph for it.
 *
 * The shape comes from what the client asked for each hotel to show: name,
 * photo, location, short description, and a way to book.
 */

export interface PlaceDetail {
  /** Where it is, phrased the way a passenger says it to a driver. */
  area: string
  desc: string
  img?: string | undefined
  /** What goes in the wizard's "destination" box. Defaults to the name. */
  destination?: string
}

export const placeDetails: Record<string, PlaceDetail> = {
  /* ── Hotels. Photographs supplied by the client. ── */
  'Sheraton Addis': {
    area: 'Taitu Street, Kazanchis',
    desc: 'The capital’s landmark five-star hotel, a short run from Bole.',
    img: photoBySlug('hotel-sheraton'),
    destination: 'Sheraton Addis, Taitu Street',
  },
  'Hilton Addis Ababa': {
    area: 'Menelik II Avenue',
    desc: 'Long-established business hotel beside the diplomatic quarter.',
    img: photoBySlug('hotel-hilton'),
    destination: 'Hilton Addis Ababa, Menelik II Avenue',
  },
  'Hyatt Regency': {
    area: 'Meskel Square',
    desc: 'On Meskel Square, within reach of the conference centres.',
    img: photoBySlug('hotel-hyatt'),
    destination: 'Hyatt Regency, Meskel Square',
  },
  'Continental Hotel': {
    area: 'Bole',
    desc: 'Close to the airport, convenient for an early departure.',
    img: photoBySlug('hotel-continental'),
    destination: 'Continental Hotel, Bole',
  },
  'Skylight Hotel': {
    area: 'Bole, by the airport',
    desc: 'Ethiopian Airlines’ hotel, minutes from the terminals.',
    img: photoBySlug('hotel-skylight'),
    destination: 'Skylight Hotel, Bole',
  },
  Ramada: {
    area: 'Bole Road',
    desc: 'On Bole Road, among the restaurants and shops of the strip.',
    img: photoBySlug('hotel-ramada'),
    destination: 'Ramada, Bole Road',
  },
  'Best Western': {
    area: 'Meskel Square',
    desc: 'Central and straightforward, near Meskel Square.',
    img: photoBySlug('hotel-best-western'),
    destination: 'Best Western, Meskel Square',
  },
  'Any Airbnb or private residence': {
    area: 'Anywhere in Addis Ababa',
    desc: 'Give the driver the address when you book. We serve any address in the city.',
  },

  /* ── City-tour districts ── */
  'Bole Main Road': { area: 'Bole', desc: 'The airport road itself, and everything along it.' },
  'Bole Edna Mall Road': { area: 'Bole', desc: 'The Edna Mall side of Bole, dense with apartments and cafés.' },
  Kazanchis: { area: 'Central', desc: 'Between the UN compounds and the city centre.' },
  '4 Kilo Bet Mengist': { area: 'Arat Kilo', desc: 'The palace and university quarter.' },
  'Piassa & Adwa': { area: 'Piassa', desc: 'The old centre, around the Adwa memorial.' },
  'Mexico Bank Skyscrapers': { area: 'Mexico Square', desc: 'The bank towers and the offices around them.' },

  /* ── Summit and conference venues ── */
  'African Union Headquarters': {
    area: 'Roosevelt Street',
    desc: 'Summit arrivals, delegation transfers and standing cover.',
  },
  'ECA Conference Center': {
    area: 'Menelik II Avenue',
    desc: 'The Economic Commission for Africa’s conference centre.',
  },

  /* ── Corporate. The venue list on the Corporate page names two of these
     differently from the summit list above, because each follows the wording
     of the client document section it came from. Both spellings are kept so
     neither list has to be edited to match the other. ── */
  'UN Economic Commission for Africa (UNECA)': {
    area: 'Menelik II Avenue',
    desc: 'The UNECA compound, on standing corporate and delegation cover.',
  },
  'All Major Hotels': {
    area: 'Across Addis Ababa',
    desc: 'Wherever your visitors are staying, on one corporate account.',
    destination: 'Hotel to be confirmed',
  },
  'Addis International Convention Center': {
    area: 'Central',
    desc: 'Large conferences, exhibitions and trade events.',
  },
  'UNECA Conference Center': {
    area: 'Menelik II Avenue',
    desc: 'United Nations sessions and the side meetings around them.',
  },

  /* ── Expat neighbourhoods ── */
  Bole: { area: 'East', desc: 'The largest expatriate quarter, and the airport road.' },
  'Wello Sefer': { area: 'South-east', desc: 'Quiet residential streets off the ring road.' },
  'Old Airport Sarbet': { area: 'West', desc: 'Embassies, international schools and compounds.' },
  CMC: { area: 'North-east', desc: 'Family housing out towards Megenagna.' },
}

/**
 * This table's entry for a place, by the name as it is being displayed.
 *
 * The lists in `airport.ts` are editable content, so `translateContent` has
 * already rendered them into Amharic by the time a card is drawn, while this
 * table is keyed in English. Looking up the displayed name directly therefore
 * missed every translated place, and the district cards lost their area,
 * description and photograph to the fallback.
 *
 * The reverse index is built from this table's own keys rather than from the
 * whole dictionary, because reversing the dictionary is ambiguous: `'AU
 * Headquarters'` and `'African Union Headquarters'` share one Amharic string,
 * and only the second has an entry here. Translating the keys we actually
 * hold cannot pick the wrong one.
 */
export function detailFor(name: string): PlaceDetail | undefined {
  return placeDetails[name] ?? placeDetails[englishName(name)]
}

/** The booking destination for a place: its override, or its own name. */
export function destinationFor(name: string): string {
  const detail = detailFor(name)
  if (detail?.destination) return detail.destination
  // English wherever the dictionary knows the name: this reaches a dispatcher
  // and the server, neither of which reads the site in Amharic.
  const english = englishName(name)
  return english in placeDetails ? english : name
}

let index: { lang: string; byTranslation: Record<string, string> } | null = null

/** The English key whose translation is `name`, or `name` unchanged. */
function englishName(name: string): string {
  const lang = getLang()
  if (lang === 'en') return name
  if (index?.lang !== lang) {
    const byTranslation: Record<string, string> = {}
    for (const key of Object.keys(placeDetails)) byTranslation[t(key)] = key
    index = { lang, byTranslation }
  }
  return index.byTranslation[name] ?? name
}

/**
 * Which service each tab books.
 *
 * The client's document groups these four lists under the airport heading,
 * but they are four different services: a hotel run is an airport transfer, a
 * district is a city tour, a hall is a summit transfer, a neighbourhood is an
 * expat arrangement. Booking from a card should start the right one rather
 * than making the reader correct it on the first step.
 *
 * Keyed by the group's id, which the admin can edit — an unknown id falls
 * back to the service the section was given.
 */
export const serviceByGroupId: Record<string, ServiceId> = {
  hotels: 'airport',
  'city-tour': 'city-tour',
  summit: 'summit',
  expats: 'expat',
}

/**
 * Where an airport transfer starts. Filling it in saves the one step every
 * passenger arriving at Bole would otherwise type out themselves.
 */
export const AIRPORT_PICKUP = 'Bole International Airport'
