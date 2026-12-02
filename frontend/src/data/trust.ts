import { contact } from '@/config/site'

/**
 * The trust strip that sits directly under the home hero.
 *
 * No counts. It used to lead with "10+ services" and a destination tally, and
 * the tally had already drifted once — it read "70+" against a catalogue of
 * 69, which is exactly the kind of small overstatement a visitor can disprove
 * by counting the cards on the next page. The client asked for the numbers to
 * go, and what replaced them says more: a claim about the service rather than
 * a figure inviting arithmetic.
 */

export interface TrustBadge {
  /** Glyph stand-in until the client supplies an icon set. */
  icon: string
  /** The large display-font figure. */
  value: string
  label: string
  desc: string
}

export const trustBadges: TrustBadge[] = [
  {
    icon: '◈',
    value: 'Complete',
    label: 'Service Range',
    desc: 'Airport, corporate, summit, expat, events and city transfers.',
  },
  {
    icon: '◉',
    value: 'Curated',
    label: 'Experiences',
    desc: 'Museums, parks, hiking, markets, malls and cultural dining.',
  },
  {
    icon: '◷',
    value: contact.hours,
    label: 'Dispatch & Support',
    desc: 'Reserve ahead or call on the day. Someone is always reachable.',
  },
  {
    icon: '✦',
    value: 'Vetted',
    label: 'Partner Network',
    desc: 'Every vehicle and chauffeur in the network is checked and approved.',
  },
]
