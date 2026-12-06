import { useMemo } from 'react'
import { useRouter } from '@/app/router'
import type { Page } from '@/app/routes'
import CategoryShowcase from '@/components/sections/CategoryShowcase'
import FleetGrid from '@/components/sections/FleetGrid'
import PlaceTabs from '@/components/sections/PlaceTabs'
import type { DestinationGroup } from '@/data/airport'
import Reveal from '@/components/ui/Reveal'
import { cardTopRule, raisedCard } from '@/components/ui/cardStyles'
import { pillGhost, pillGold } from '@/components/ui/buttonStyles'
import { serviceBySlug, serviceCatalog, type CatalogService } from '@/data/service-catalog'
import { setBookingIntent } from '@/features/booking/intent'
import { useContent } from '@/features/cms'
import { t } from '@/features/i18n'
import { useTilt } from '@/hooks/useTilt'

interface Props {
  navigate: (p: Page) => void
}

/**
 * One service, in full.
 *
 * Every service in the catalogue has its own address — `#/services/city-tour`
 * — and they all render this. Which one is decided by the current page id,
 * the same way the admin console picks its section, because the router
 * matches exact paths rather than patterns.
 *
 * What a visitor came for is underneath the heading: for an airport transfer,
 * the hotels it drives to; for the tours, the museums and parks it covers.
 * Those lists already exist — this page shows the ones that belong to the
 * service being read about, rather than making someone find them on another
 * page.
 */
export default function ServiceDetail({ navigate }: Props) {
  const { page } = useRouter()
  const slug = page.replace(/^service-/, '')
  const service = serviceBySlug.get(slug)

  const { destinationGroups } = useContent('airport')
  const { venues } = useContent('corporate')

  const related = useMemo(
    () => serviceCatalog.filter((s) => s.slug !== slug).slice(0, 3),
    [slug],
  )

  if (!service) {
    // A service removed from the catalogue while its address is still linked.
    return (
      <div style={{ background: 'var(--ink)', minHeight: '100vh', paddingTop: 'var(--nav-h)', display: 'flex', alignItems: 'center' }}>
        <div style={{ maxWidth: 560, margin: '0 auto', padding: '80px 32px', textAlign: 'center' }}>
          <h1 style={{ fontFamily: 'var(--font-display)', fontSize: 34, fontWeight: 700, color: '#FFFFFF', marginBottom: 16 }}>
            {t('We do not have that service.')}
          </h1>
          <button onClick={() => navigate('services')} className="shine shine-dark press" style={{ ...pillGold, padding: '14px 30px' }}>
            {t('See every service')}
          </button>
        </div>
      </div>
    )
  }

  /**
   * `corporate` is assembled from the venue list the Corporate page already
   * shows, rather than copied into `airport.ts`: the airport page renders
   * every group in that file as a tab, and conference venues are not airport
   * destinations. One editable list, shown in two places.
   */
  const group = resolveGroup(service.showcase?.placeGroup, destinationGroups, venues)

  const book = () => {
    setBookingIntent({ serviceId: service.serviceId })
    navigate('booking')
  }

  return (
    <div style={{ background: 'var(--ink)', minHeight: '100vh', paddingTop: 'var(--nav-h)' }}>
      {/* Hero */}
      <section style={{ position: 'relative', minHeight: 420, display: 'flex', alignItems: 'center', overflow: 'hidden' }}>
        <div
          aria-hidden="true"
          style={{
            position: 'absolute',
            inset: 0,
            backgroundImage: `url(${service.img})`,
            backgroundSize: 'cover',
            backgroundPosition: 'center',
          }}
        />
        <div aria-hidden="true" style={{ position: 'absolute', inset: 0, background: 'linear-gradient(100deg, rgba(0,0,0,0.92) 0%, rgba(0,0,0,0.70) 52%, rgba(0,0,0,0.35) 100%)' }} />
        <div aria-hidden="true" style={{ position: 'absolute', bottom: 0, left: 0, right: 0, height: 140, background: 'linear-gradient(to top, var(--ink), transparent)' }} />

        <div className="gutter" style={{ position: 'relative', maxWidth: 1240, margin: '0 auto', padding: '72px 32px', width: '100%' }}>
          <Reveal>
            <button
              onClick={() => navigate('services')}
              style={{
                background: 'none',
                border: 'none',
                cursor: 'pointer',
                padding: 0,
                marginBottom: 18,
                fontFamily: 'var(--font-body)',
                fontSize: 11,
                fontWeight: 700,
                letterSpacing: '0.16em',
                textTransform: 'uppercase',
                color: 'var(--gold)',
              }}
            >
              ← {t('All services')}
            </button>
            <h1
              style={{
                fontFamily: 'var(--font-display)',
                fontSize: 'clamp(30px, 4.6vw, 56px)',
                fontWeight: 700,
                color: '#FFFFFF',
                lineHeight: 1.08,
                margin: '0 0 14px',
                maxWidth: 760,
              }}
            >
              {t(service.title)}
            </h1>
            <p
              style={{
                fontFamily: 'var(--font-display)',
                fontStyle: 'italic',
                fontSize: 'clamp(17px, 2.1vw, 23px)',
                fontWeight: 600,
                background: 'var(--gold-gradient-h)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                backgroundClip: 'text',
                margin: '0 0 18px',
              }}
            >
              {t(service.tagline)}
            </p>
            <p style={{ fontSize: 16, lineHeight: 1.8, color: 'rgba(255,255,255,0.78)', maxWidth: 620, margin: '0 0 30px' }}>
              {t(service.intro)}
            </p>
            <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
              <button onClick={book} className="shine shine-dark press" style={{ ...pillGold, padding: '15px 32px' }}>
                {t(service.cta)}
              </button>
              <button onClick={() => navigate('contact')} className="shine press" style={{ ...pillGhost, padding: '15px 32px' }}>
                {t('Talk to us first')}
              </button>
            </div>
          </Reveal>
        </div>
      </section>

      {/* What is included */}
      <section style={{ padding: '72px 32px' }}>
        <div style={{ maxWidth: 1240, margin: '0 auto' }}>
          <Reveal>
            <p className="label-caps" style={{ color: 'var(--gold)', marginBottom: 24 }}>{t('What this includes')}</p>
          </Reveal>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: 14 }}>
            {service.features.map((feature, i) => (
              <Reveal key={feature} variant="lift" index={i % 6}>
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'flex-start',
                    gap: 12,
                    padding: '18px 20px',
                    borderRadius: 12,
                    background: 'var(--surface)',
                    border: '1px solid rgba(255,255,255,0.09)',
                    height: '100%',
                  }}
                >
                  <span aria-hidden="true" style={{ color: 'var(--gold)', fontSize: 13, lineHeight: 1.6 }}>◆</span>
                  <span style={{ fontSize: 14, color: 'rgba(255,255,255,0.86)', lineHeight: 1.6 }}>{t(feature)}</span>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* The places this service drives to, where it has a list of its own. */}
      {group && (
        <PlaceTabs
          eyebrow="Where this takes you"
          title="Every stop,"
          accent="one tap from a booking."
          groups={[group]}
          serviceId={service.serviceId}
          navigate={navigate}
        />
      )}

      {/* For the tours, the Explore Addis catalogue by category. */}
      {service.showcase?.categories && (
        <CategoryShowcase cats={service.showcase.categories} navigate={navigate} tone="band" />
      )}

      {/* Where the car is the decision - a wedding, a prom - the cars
          themselves, each one booking its own class. */}
      {service.showcase?.fleetClasses && (
        <section
          style={{
            padding: '80px 48px',
            background: 'var(--charcoal)',
            borderTop: '1px solid rgba(255,255,255,0.06)',
          }}
        >
          <div style={{ maxWidth: 1380, margin: '0 auto' }}>
            <Reveal>
              <p className="label-caps" style={{ color: 'var(--gold)', marginBottom: 14 }}>
                {t('The cars for it')}
              </p>
              <h2
                style={{
                  fontFamily: 'var(--font-display)',
                  fontSize: 'clamp(26px, 3.4vw, 42px)',
                  fontWeight: 700,
                  color: '#FFFFFF',
                  lineHeight: 1.12,
                  margin: '0 0 14px',
                }}
              >
                {t('Arrive in one of these.')}
              </h2>
              <p style={{ fontSize: 15, color: 'rgba(255,255,255,0.7)', maxWidth: 620, lineHeight: 1.7, margin: '0 0 34px' }}>
                {t('Choosing one here carries it into the booking form, so the question is not asked twice.')}
              </p>
            </Reveal>

            <FleetGrid navigate={navigate} classes={service.showcase.fleetClasses} serviceId={service.serviceId} />

            <Reveal>
              <button
                onClick={() => navigate('fleet')}
                className="arrow-host"
                style={{
                  marginTop: 32,
                  background: 'none',
                  border: 'none',
                  padding: 0,
                  cursor: 'pointer',
                  fontFamily: 'var(--font-body)',
                  fontSize: 11,
                  fontWeight: 700,
                  letterSpacing: '0.16em',
                  textTransform: 'uppercase',
                  color: 'var(--gold)',
                }}
              >
                {t('See the whole fleet')} <span className="arrow-slide">→</span>
              </button>
            </Reveal>
          </div>
        </section>
      )}

      {/* Other services */}
      <section style={{ padding: '72px 32px 96px', borderTop: '1px solid rgba(255,255,255,0.08)' }}>
        <div style={{ maxWidth: 1240, margin: '0 auto' }}>
          <Reveal>
            <p className="label-caps" style={{ color: 'var(--gold)', marginBottom: 22 }}>{t('Also available')}</p>
          </Reveal>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: 16 }}>
            {related.map((other, i) => (
              <RelatedCard key={other.slug} service={other} index={i} navigate={navigate} />
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}

/**
 * The list of places a service's tab shows.
 *
 * Most services name a group in `data/airport.ts` and get it back unchanged.
 * The four below are assembled instead, from lists the site already holds and
 * the client already edits, because they have no list of their own: the
 * client's service document gives Point-to-Point, Hourly and Diplomatic a
 * description and nothing else.
 *
 * They are assembled here rather than added to `airport.ts` for a concrete
 * reason: the Airport Transfer page renders every group in that file as a
 * tab, and a conference centre is not an airport destination. Every place
 * named below already has its district and description in
 * `data/place-details.ts`, so none of this invents a fact about the business.
 */
function resolveGroup(
  id: string | undefined,
  groups: DestinationGroup[],
  venues: string[],
): DestinationGroup | undefined {
  if (!id) return undefined
  const placesOf = (gid: string) => groups.find((g) => g.id === gid)?.places ?? []
  const unique = (...lists: string[][]) => [...new Set(lists.flat())]

  switch (id) {
    case 'corporate':
      return {
        id,
        label: 'Venues we serve',
        blurb:
          'Headquarters, conference centres and the hotels delegations stay in, on standing corporate arrangements.',
        places: venues,
      }

    // Point-to-point goes between the districts, so it shows the districts:
    // the city-tour route and the residential areas, which between them are
    // the parts of Addis the site already describes.
    case 'city-areas':
      return {
        id,
        label: 'Areas we cover',
        blurb:
          'Between any two addresses in the city. These are the districts we run between most, and the list is not a limit.',
        places: unique(placesOf('city-tour'), placesOf('expats')),
      }

    // Diplomatic travel goes to the institutions, and lives in the two
    // quarters around them.
    case 'diplomatic':
      return {
        id,
        label: 'Missions and institutions',
        blurb:
          'The institutions our diplomatic clients travel to, and the two quarters most missions sit in.',
        // Translated here because the rest of the list arrives translated:
      // these two are written in this file rather than read from content,
      // and untranslated they would sit in English among Amharic neighbours.
      places: unique(placesOf('summit'), [t('Kazanchis'), t('Old Airport Sarbet')]),
      }

    default:
      return groups.find((g) => g.id === id)
  }
}

function RelatedCard({
  service,
  index,
  navigate,
}: {
  service: CatalogService
  index: number
  navigate: (p: Page) => void
}) {
  const tilt = useTilt<HTMLDivElement>({ max: 5 })
  const go = () => navigate(`service-${service.slug}` as Page)

  return (
    <Reveal variant="lift" index={index}>
      <div
        ref={tilt.ref}
        {...tilt.handlers}
        className={tilt.className}
        onClick={go}
        onKeyDown={(e) => (e.key === 'Enter' || e.key === ' ') && (e.preventDefault(), go())}
        role="button"
        tabIndex={0}
        style={{ ...raisedCard(tilt.active), cursor: 'pointer', padding: '24px 24px 26px', height: '100%' }}
      >
        <span aria-hidden="true" className="tilt-sheen" />
        <div style={{ ...cardTopRule(tilt.active) }} />
        <h3 style={{ fontFamily: 'var(--font-display)', fontSize: 18, fontWeight: 600, color: '#FFFFFF', margin: '0 0 8px' }}>
          {t(service.title)}
        </h3>
        <p style={{ fontSize: 13, color: 'rgba(255,255,255,0.66)', lineHeight: 1.6, margin: 0 }}>{t(service.tagline)}</p>
      </div>
    </Reveal>
  )
}
