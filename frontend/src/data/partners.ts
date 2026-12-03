import type { Partner } from '@/types'
import ethiopianAirlinesLogo from '@/assets/images/image-6.png'
import ghionLogo from '@/assets/images/image-7.png'
import sheratonLogo from '@/assets/images/sheraton-addis-logo.png'
import skylightLogo from '@/assets/images/skylight-hotel-logo.png'

/**
 * Partner logos for the home-page marquee.
 *
 * A `null` logo renders the name's monogram instead — that is the intended
 * fallback for partners who have not supplied artwork, not a bug. Remote
 * Five of these used to hot-link logo.clearbit.com. That service has been
 * shut down and the hostname no longer resolves, so the requests failed on
 * every page load and the cards fell back to initials anyway. They are
 * `null` now: the same thing on screen, without asking the browser for a
 * file that cannot exist. Replace them with licensed assets the client
 * holds — see docs/IMAGE-BRIEF, and get permission for each mark.
 */

export const partnersRowOne: Partner[] = [
  { name: 'Skylight Hotel', sub: 'Luxury Hotel', logo: skylightLogo },
  { name: 'Sheraton Addis', sub: 'Five-Star Resort', logo: sheratonLogo },
  { name: 'Adwa Museum', sub: 'Cultural Heritage', logo: null },
  { name: 'African Union', sub: 'International Institution', logo: null },
  { name: 'Ethiopian Airlines', sub: 'National Carrier', logo: ethiopianAirlinesLogo },
  { name: 'Hilton Addis Ababa', sub: 'Business Hotel', logo: null },
]

export const partnersRowTwo: Partner[] = [
  { name: 'Radisson Blu', sub: 'Premier Hotel', logo: null },
  { name: 'UN ECA', sub: 'United Nations', logo: null },
  { name: 'Hyatt Regency', sub: 'Luxury Hotel', logo: null },
  { name: 'Ghion Hotel', sub: 'Heritage Hotel', logo: ghionLogo },
  { name: 'Jupiter Hotel', sub: 'Business Hotel', logo: null },
  { name: 'AU Headquarters', sub: 'Diplomatic District', logo: null },
]
