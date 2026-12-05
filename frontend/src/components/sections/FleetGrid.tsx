import type { CSSProperties } from 'react'
import type { Page } from '@/app/routes'
import Reveal from '@/components/ui/Reveal'
import { raisedCard, cardTopRule } from '@/components/ui/cardStyles'
import { setBookingIntent } from '@/features/booking/intent'
import { useContent } from '@/features/cms'
import { t, tf } from '@/features/i18n'
import { useTilt } from '@/hooks'
import type { ServiceId, Vehicle, VehicleClassId } from '@/types'

interface FleetGridProps {
  navigate: (page: Page) => void
  /** Show only the first n cars. Omit for the whole fleet. */
  limit?: number
  /**
   * Show only the cars in these classes, in the order given. A wedding page
   * wants the limousines and the guest coach, not the airport van.
   */
  classes?: VehicleClassId[]
  /**
   * The service a card books, where the page knows it. Choosing the Hummer on
   * the wedding page says both things the wizard would otherwise ask: it is a
   * wedding, and it is a limousine.
   */
  serviceId?: ServiceId
}

/**
 * The fleet, as cards that book the car they show.
 *
 * Lives here rather than in a page because two pages draw it: the home page
 * shows a few as a taster, and `/fleet` shows all ten. Keeping one component
 * means a change to the card is a change in one place, which is the mistake
 * the fleet has already made once — the showcase and the booking wizard were
 * two lists of the same cars and drifted apart.
 */
export default function FleetGrid({ navigate, limit, classes, serviceId }: FleetGridProps) {
  const fleet = useContent('fleet')
  // Grouped by class in the order asked for, so a wedding page leads with the
  // limousines rather than with whatever the fleet happens to list first.
  const picked = classes
    ? classes.flatMap((id) => fleet.filter((v) => v.classId === id))
    : fleet
  const shown = limit ? picked.slice(0, limit) : picked

  return (
    <div
      className="fleet-grid"
      style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: 18 }}
    >
      {shown.map((v, i) => (
        <VehicleCard
          key={v.id}
          vehicle={v}
          index={i}
          onBook={() => {
            setBookingIntent({ vehicleClass: v.classId, ...(serviceId ? { serviceId } : {}) })
            navigate('booking')
          }}
        />
      ))}
    </div>
  )
}

/** A fleet card: the photograph pushes in while the card tips. */
function VehicleCard({ vehicle, index, onBook }: { vehicle: Vehicle; index: number; onBook: () => void }) {
  const tilt = useTilt({ max: 6, lift: -8 })
  const active = tilt.active

  return (
    <Reveal variant="lift" index={index}>
      <div
        ref={tilt.ref}
        {...tilt.handlers}
        className={tilt.className}
        onClick={onBook}
        onKeyDown={(e) => (e.key === 'Enter' || e.key === ' ') && (e.preventDefault(), onBook())}
        role="button"
        tabIndex={0}
        aria-label={tf('Book the {name}', { name: vehicle.name })}
        style={{ ...raisedCard(active), cursor: 'pointer', height: '100%', display: 'flex', flexDirection: 'column' }}
      >
        <span aria-hidden="true" className="tilt-sheen" style={{ zIndex: 3 }} />
        {/* Above the photo, so the rule is not clipped by it. */}
        <div style={{ ...cardTopRule(active), zIndex: 2 }} />

        <div className="img-frame" style={{ position: 'relative', height: 220, overflow: 'hidden', background: 'var(--charcoal)' }}>
          <img
            src={vehicle.img}
            alt={vehicle.name}
            loading="lazy"
            className="img-zoom"
            style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
          />
          {/* The photograph meets the card body in a gradient rather than a
              hard line, so the two read as one surface. */}
          <div
            aria-hidden="true"
            style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to top, var(--surface-3) 0%, transparent 42%)' }}
          />
          {/* What it suits, over the picture: the first thing a passenger
              choosing a car actually wants to know. */}
          <span
            className="tilt-layer-sm"
            style={{
              position: 'absolute', left: 18, bottom: 14, zIndex: 2,
              fontFamily: 'var(--font-body)', fontSize: 9, fontWeight: 700,
              letterSpacing: '0.2em', textTransform: 'uppercase',
              background: 'var(--gold-gradient-h)',
              WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text',
            }}
          >
            {t(vehicle.note)}
          </span>
        </div>

        <div className="tilt-layer-sm" style={{ padding: '22px 26px 26px', display: 'flex', flexDirection: 'column', flex: 1 }}>
          <h3 style={{ fontFamily: 'var(--font-display)', fontSize: 22, fontWeight: 700, color: '#FFFFFF', margin: '0 0 8px', lineHeight: 1.2 }}>
            {t(vehicle.name)}
          </h3>
          <p style={{ fontSize: 13, color: 'rgba(255,255,255,0.72)', margin: '0 0 20px', lineHeight: 1.65, flex: 1 }}>
            {t(vehicle.desc)}
          </p>

          <div style={{ display: 'flex', gap: 26, borderTop: '1px solid rgba(255,255,255,0.1)', paddingTop: 16, marginBottom: 18 }}>
            <Spec label="Passengers" value={`${vehicle.capacity} ${t('pax')}`} />
            <Spec label="Luggage" value={t(vehicle.luggage)} />
          </div>

          {/* Books this class, not a blank form: choosing the car was the
              decision, and the wizard should not ask for it again. */}
          <span className="shine shine-dark cta-glow arrow-host" style={{ ...bookVehicleButton }}>
            {t('Book this vehicle')} <span className="arrow-slide">→</span>
          </span>
        </div>
      </div>
    </Reveal>
  )
}

function Spec({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <p className="label-caps" style={{ fontSize: 8, marginBottom: 5, color: 'rgba(255,255,255,0.42)' }}>{t(label)}</p>
      <p style={{ fontSize: 13.5, color: '#FFFFFF', fontWeight: 600, margin: 0 }}>{value}</p>
    </div>
  )
}

const bookVehicleButton: CSSProperties = {
  alignSelf: 'flex-start',
  background: 'var(--gold-gradient)',
  color: 'var(--ink)',
  borderRadius: 'var(--radius-pill)',
  fontFamily: 'var(--font-body)',
  fontSize: 10,
  fontWeight: 800,
  letterSpacing: '0.16em',
  textTransform: 'uppercase',
  padding: '11px 22px',
  display: 'inline-block',
}
