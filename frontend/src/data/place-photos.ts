/**
 * The client's own photography, keyed by the name of the place it shows.
 *
 * The files live in `assets/images/places/` and are picked up by a glob
 * rather than thirty-five import lines, so adding one is: drop the file in,
 * add its name here. Vite resolves the glob at build time, so only the files
 * that exist are bundled and each gets a hashed URL like any other asset.
 *
 * The key is the destination's exact `name` in `destinations.ts`, which is
 * also how a place gets a photo in two categories at once: Entoto Mountain
 * is both a park and a hike, and the Ethnological Museum is both a museum and
 * a piece of architecture. Where two entries are genuinely different places
 * with similar names — Gullele Botanical Garden the park, Gullele Botanic
 * Garden the trail — they have their own files.
 */

const files = import.meta.glob('../assets/images/places/*.webp', {
  eager: true,
  import: 'default',
}) as Record<string, string>

/** `../assets/images/places/merkato.webp` → `merkato`. */
const bySlug = new Map(
  Object.entries(files).map(([path, url]) => [path.split('/').pop()!.replace('.webp', ''), url]),
)

/** Destination name → the file that shows it. */
const slugByName: Record<string, string> = {
  /* Museums and landmarks */
  'Tseka Negest Be’ata LeMariam Museum': 'tseka-negest-museum',
  'Holy Trinity Cathedral Museum': 'holy-trinity-cathedral',
  'Ethiopian National Museum': 'ethiopian-national-museum',
  'Ethiopian Postal Museum': 'ethiopian-postal-museum',
  'Zoological Natural History Museum': 'zoological-natural-history-museum',
  'Addis Ababa Museum': 'addis-ababa-museum',
  'African Unbound Museum': 'african-unbound-museum',
  'Entoto St. Mary Church Museum': 'entoto-st-mary-church-museum',
  'Ethiopian Science Museum': 'ethiopian-science-museum',
  'Ethnological Museum': 'ethnological-museum',
  'Grand Anwar Mosque': 'grand-anwar-mosque',
  'ZOMA Museum': 'zoma-museum',
  'Women’s Rehabilitation and Skill Enhancement Center': 'womens-rehabilitation-centre',
  'Palace Museum': 'palace-museum',
  'Greek Orthodox Church': 'greek-orthodox-church',
  'Menbere Patriarch Museum and Library': 'menbere-patriarch-museum',

  /* Parks */
  'Entoto Mountain & Entoto Park': 'entoto-mountain',
  'Friendship Park I': 'friendship-park-1',
  'Friendship Park II': 'friendship-park-2',
  'Gullele Botanical Garden': 'gullele-botanical-garden',
  'Unity Park': 'unity-park',

  /* Hiking */
  'Gullele Botanic Garden': 'gullele-botanic-garden-hiking',
  'Yeka Forest (Washa Mikael)': 'yeka-forest',
  'Wochecha Mountain': 'wochecha-mountain',
  'Legahar Train Station to Mayor’s Office': 'legahar-to-mayors-office',
  'Meskel Square to 6 Kilo': 'meskel-square-to-6-kilo',

  /* Authentic shopping */
  Merkato: 'merkato',
  'Shiro Meda': 'shiro-meda',
  'Post Office Market': 'post-office-market',
  'Leather Market at Hilton': 'leather-market-hilton',
  'Leather Market in Bole': 'leather-market-bole',

  /* Malls */
  'Century Mall': 'century-mall',
  'Gast Mall': 'gast-mall',
  'Eliana Mall': 'eliana-mall',
  'Ambassador Mall': 'ambassador-mall',

  /* Architecture — the same buildings, seen as architecture */
  'Holy Trinity Cathedral': 'holy-trinity-cathedral',
}

/** The photograph for a place, or `undefined` to fall back to the pool. */
export function photoFor(name: string): string | undefined {
  const slug = slugByName[name]
  return slug ? bySlug.get(slug) : undefined
}

/** A hotel, district or venue photograph, looked up by its own slug. */
export function photoBySlug(slug: string): string | undefined {
  return bySlug.get(slug)
}

if (import.meta.env.DEV) {
  // A file nobody claims is a photograph that will never be seen, and a name
  // with no file is a typo in the table above. Both are worth saying once.
  const claimed = new Set(Object.values(slugByName))
  const unclaimed = [...bySlug.keys()].filter((s) => !claimed.has(s) && !s.startsWith('hotel-'))
  const missing = Object.entries(slugByName).filter(([, slug]) => !bySlug.has(slug))
  if (unclaimed.length > 0) console.info('[photos] no destination uses:', unclaimed.join(', '))
  for (const [name, slug] of missing) console.warn(`[photos] ${name} points at a missing ${slug}.webp`)
}
