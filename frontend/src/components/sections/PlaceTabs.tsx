import { useState, type CSSProperties } from 'react'
import type { Page } from '@/app/routes'
import type { ServiceId } from '@/types'
import Reveal from '@/components/ui/Reveal'
import { cardTopRule, raisedCard } from '@/components/ui/cardStyles'
import type { DestinationGroup } from '@/data/airport'
import {
  AIRPORT_PICKUP,
  destinationFor,
  placeDetails,
  serviceByGroupId,
  type PlaceDetail,
} from '@/data/place-details'
import { setBookingIntent } from '@/features/booking/intent'
import { t } from '@/features/i18n'
import { useTilt } from '@/hooks/useTilt'

interface PlaceTabsProps {
  /** Heading above the tabs. */
  eyebrow: string
  title: string
  accent?: string
  groups: DestinationGroup[]
  /** The service a tab books, when its id is not one of the known four. */
  serviceId: ServiceId
  navigate: (page: Page) => void
}

/**
 * The places a service drives to, as tabs.
 *
 * The client's service document lists, under each service, the hotels or
 * districts or venues it covers, and asks for each list to be its own tab.
 * This renders that: one tab per list, a card per place, and a button on
 * every card that opens the booking wizard with the service and the
 * destination already chosen.
 *
 * That button is the point. A list of hotels is a brochure; a list of hotels
 * where each one is one tap from a booking is the service.
 */
export default function PlaceTabs({ eyebrow, title, accent, groups, serviceId, navigate }: PlaceTabsProps) {
  const [activeId, setActiveId] = useState(groups[0]?.id ?? '')
  const active = groups.find((g) => g.id === activeId) ?? groups[0]
  if (!active) return null

  const book = (group: DestinationGroup, name: string) => {
    const service = serviceByGroupId[group.id] ?? serviceId
    setBookingIntent({
      serviceId: service,
      destination: destinationFor(name),
      // Arriving at Bole is the one thing an airport transfer always knows.
      ...(service === 'airport' ? { pickup: AIRPORT_PICKUP } : {}),
    })
    navigate('booking')
  }

  return (
    <section style={{ padding: '88px 32px', background: 'var(--ink)' }}>
      <div style={{ maxWidth: 1240, margin: '0 auto' }}>
        <Reveal>
          <p className="label-caps" style={{ color: 'var(--gold)', marginBottom: 14 }}>{t(eyebrow)}</p>
          <h2
            style={{
              fontFamily: 'var(--font-display)',
              fontSize: 'clamp(28px, 3.6vw, 44px)',
              fontWeight: 700,
              color: '#FFFFFF',
              lineHeight: 1.12,
              margin: '0 0 10px',
            }}
          >
            {t(title)}
            {accent && (
              <>
                {' '}
                <em
                  style={{
                    fontWeight: 600,
                    background: 'var(--gold-gradient-h)',
                    WebkitBackgroundClip: 'text',
                    WebkitTextFillColor: 'transparent',
                    backgroundClip: 'text',
                  }}
                >
                  {t(accent)}
                </em>
              </>
            )}
          </h2>
        </Reveal>

        {/* Tabs. Only drawn when there is more than one list: a single tab is
            a label pretending to be a choice. */}
        {groups.length > 1 && (
          <Reveal index={1}>
            <div
              role="tablist"
              aria-label={t(title)}
              className="place-tabs"
              style={{ display: 'flex', gap: 6, flexWrap: 'wrap', margin: '22px 0 6px' }}
            >
              {groups.map((group) => {
                const on = group.id === active.id
                return (
                  <button
                    key={group.id}
                    role="tab"
                    aria-selected={on}
                    onClick={() => setActiveId(group.id)}
                    className="press"
                    style={{
                      background: on ? 'var(--gold-gradient)' : 'transparent',
                      color: on ? 'var(--ink)' : 'rgba(255,255,255,0.78)',
                      border: on ? 'none' : '1px solid rgba(255,255,255,0.22)',
                      borderRadius: 'var(--radius-pill)',
                      cursor: 'pointer',
                      fontFamily: 'var(--font-body)',
                      fontSize: 11.5,
                      fontWeight: on ? 800 : 600,
                      letterSpacing: '0.12em',
                      textTransform: 'uppercase',
                      padding: '11px 22px',
                      transition: 'background 0.2s, color 0.2s, border-color 0.2s',
                    }}
                  >
                    {t(group.label)}
                  </button>
                )
              })}
            </div>
          </Reveal>
        )}

        <Reveal index={2}>
          <p style={{ fontSize: 14.5, color: 'rgba(255,255,255,0.62)', lineHeight: 1.7, margin: '14px 0 30px', maxWidth: 620 }}>
            {t(active.blurb)}
          </p>
        </Reveal>

        <div
          className="place-grid"
          style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(260px, 1fr))', gap: 16 }}
        >
          {active.places.map((name, i) => (
            <PlaceCard
              key={name}
              name={name}
              detail={placeDetails[name]}
              index={i}
              onBook={() => book(active, name)}
            />
          ))}
        </div>
      </div>
    </section>
  )
}

function PlaceCard({
  name,
  detail,
  index,
  onBook,
}: {
  name: string
  /** Absent for a place the client has added but not yet described. */
  detail: PlaceDetail | undefined
  index: number
  onBook: () => void
}) {
  const tilt = useTilt<HTMLDivElement>({ max: 5 })

  return (
    <Reveal variant="lift" index={index % 6}>
      <div
        ref={tilt.ref}
        {...tilt.handlers}
        className={tilt.className}
        style={{ ...raisedCard(tilt.active), height: '100%', display: 'flex', flexDirection: 'column' }}
      >
        <span aria-hidden="true" className="tilt-sheen" style={{ zIndex: 3 }} />
        <div style={{ ...cardTopRule(tilt.active), zIndex: 2 }} />

        {detail?.img ? (
          <div style={{ height: 160, overflow: 'hidden', background: 'var(--surface)' }}>
            <img
              src={detail.img}
              alt={name}
              loading="lazy"
              style={{
                width: '100%',
                height: '100%',
                objectFit: 'cover',
                transition: 'transform 0.6s cubic-bezier(0.22, 1, 0.36, 1)',
                transform: tilt.active ? 'scale(1.06)' : 'scale(1)',
              }}
            />
          </div>
        ) : (
          /* No photograph: a lettered plate rather than a grey box, so a
             district card does not look like an image that failed to load. */
          <div
            aria-hidden="true"
            style={{
              height: 92,
              display: 'grid',
              placeItems: 'center',
              background: 'linear-gradient(135deg, var(--surface-3), var(--surface))',
              borderBottom: '1px solid rgba(255,255,255,0.07)',
            }}
          >
            <span
              style={{
                fontFamily: 'var(--font-display)',
                fontSize: 26,
                fontWeight: 700,
                letterSpacing: '0.12em',
                background: 'var(--gold-gradient-h)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                backgroundClip: 'text',
                opacity: 0.85,
              }}
            >
              {name.slice(0, 2).toUpperCase()}
            </span>
          </div>
        )}

        <div className="tilt-layer-sm" style={{ padding: '20px 22px 22px', display: 'flex', flexDirection: 'column', flex: 1 }}>
          <p className="label-caps" style={{ color: 'rgba(255,255,255,0.45)', fontSize: 8.5, marginBottom: 7 }}>
            {t(detail?.area ?? 'Addis Ababa')}
          </p>
          <h3 style={{ fontFamily: 'var(--font-display)', fontSize: 18, fontWeight: 600, color: '#FFFFFF', margin: '0 0 7px', lineHeight: 1.25 }}>
            {name}
          </h3>
          <p style={{ fontSize: 13, color: 'rgba(255,255,255,0.68)', lineHeight: 1.6, margin: '0 0 18px', flex: 1 }}>
            {detail?.desc ? t(detail.desc) : t('Door to door, with a chauffeur who knows the route.')}
          </p>
          <button
            onClick={onBook}
            className="shine shine-dark press"
            style={bookButton}
          >
            {t('Book a Ride')}
          </button>
        </div>
      </div>
    </Reveal>
  )
}

const bookButton: CSSProperties = {
  alignSelf: 'flex-start',
  background: 'var(--gold-gradient)',
  color: 'var(--ink)',
  border: 'none',
  borderRadius: 'var(--radius-pill)',
  cursor: 'pointer',
  fontFamily: 'var(--font-body)',
  fontSize: 10,
  fontWeight: 800,
  letterSpacing: '0.16em',
  textTransform: 'uppercase',
  padding: '11px 22px',
}
