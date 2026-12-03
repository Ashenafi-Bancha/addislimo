import type { CSSProperties } from 'react'
import { pillOutline } from '@/components/ui/buttonStyles'
import { cardTopRule, raisedCard } from '@/components/ui/cardStyles'
import CategoryShowcase from '@/components/sections/CategoryShowcase'
import PlaceTabs from '@/components/sections/PlaceTabs'
import Reveal from '@/components/ui/Reveal'
import { useTilt } from '@/hooks'
import type { HomeService } from '@/data/services'
import type { Vehicle } from '@/types'
import { useContent } from '@/features/cms'
import PartnerCard from '@/components/ui/PartnerCard'
import HomeHero from '@/components/sections/HomeHero'
import TrustStrip from '@/components/sections/TrustStrip'
import QuickLinks from '@/components/sections/QuickLinks'
import type { Page } from '@/app/routes'
import { setBookingIntent } from '@/features/booking/intent'
import { t, tf } from '@/features/i18n'

interface HomeProps { navigate: (p: Page) => void }

export default function Home({ navigate }: HomeProps) {
  const homeServices = useContent('home_services')
  const fleet = useContent('fleet')
  const { rowOne: partnersRowOne, rowTwo: partnersRowTwo } = useContent('partner_logos')
  // The four tabbed lists from the client's service document.
  const { destinationGroups } = useContent('airport')
  const copy = useContent('home_sections')

  return (
    <div style={{ background: 'var(--ink)', minHeight: '100vh' }}>

      {/* ── HERO ── */}
      <HomeHero navigate={navigate} />

      {/* ── TRUSTED BY ── */}
      <section style={{
        padding: '100px 0',
        background: 'linear-gradient(180deg, var(--charcoal) 0%, var(--ink) 100%)',
        borderTop: '1px solid rgba(255,255,255,0.08)',
        borderBottom: '1px solid rgba(255,255,255,0.08)',
        overflow: 'hidden',
      }}>
        {/* Heading */}
        <div className="gutter" style={{ textAlign: 'center', marginBottom: 64, padding: '0 48px' }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 16, marginBottom: 20 }}>
            <div style={{ height: 1, width: 48, background: 'linear-gradient(to right, transparent, rgba(212,175,90,0.5))' }} />
            <p className="label-caps" style={{ color: 'var(--gold)', fontSize: 9, letterSpacing: '0.3em' }}>{copy.partnersEyebrow}</p>
            <div style={{ height: 1, width: 48, background: 'linear-gradient(to left, transparent, rgba(212,175,90,0.5))' }} />
          </div>
          <h2 style={{
            fontFamily: 'var(--font-display)',
            fontSize: 'clamp(32px, 4vw, 52px)',
            fontWeight: 700,
            color: '#FFFFFF',
            lineHeight: 1.05,
            letterSpacing: '-0.01em',
          }}>{copy.partnersTitle}</h2>
        </div>

        {/* Marquee row 1 — left */}
        <div style={{ position: 'relative', marginBottom: 16 }}>
          <div style={{ position: 'absolute', left: 0, top: 0, bottom: 0, width: 160, background: 'linear-gradient(to right, var(--charcoal), transparent)', zIndex: 2, pointerEvents: 'none' }} />
          <div style={{ position: 'absolute', right: 0, top: 0, bottom: 0, width: 160, background: 'linear-gradient(to left, var(--charcoal), transparent)', zIndex: 2, pointerEvents: 'none' }} />
          <div style={{ display: 'flex', animation: 'marqueeLeft 36s linear infinite', width: 'max-content' }}>
            {[...Array(2)].map((_, rep) => (
              <div key={rep} style={{ display: 'flex', gap: 14, paddingRight: 14 }}>
                {partnersRowOne.map((p, i) => <PartnerCard key={`r1-${rep}-${i}`} name={p.name} sub={p.sub} logo={p.logo || null} />)}
              </div>
            ))}
          </div>
        </div>

        {/* Marquee row 2 — right (opposite direction) */}
        <div style={{ position: 'relative' }}>
          <div style={{ position: 'absolute', left: 0, top: 0, bottom: 0, width: 160, background: 'linear-gradient(to right, var(--ink), transparent)', zIndex: 2, pointerEvents: 'none' }} />
          <div style={{ position: 'absolute', right: 0, top: 0, bottom: 0, width: 160, background: 'linear-gradient(to left, var(--ink), transparent)', zIndex: 2, pointerEvents: 'none' }} />
          <div style={{ display: 'flex', animation: 'marqueeRight 40s linear infinite', width: 'max-content' }}>
            {[...Array(2)].map((_, rep) => (
              <div key={rep} style={{ display: 'flex', gap: 14, paddingRight: 14 }}>
                {partnersRowTwo.map((p, i) => <PartnerCard key={`r2-${rep}-${i}`} name={p.name} sub={p.sub} logo={p.logo || null} />)}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── TRUST STRIP ── */}
      <TrustStrip />

      {/* ── QUICK LINKS ── */}
      <QuickLinks navigate={navigate} />

      {/* ── SERVICES ── */}
      <section style={{ padding: '112px 48px', maxWidth: 1380, margin: '0 auto' }}>
        <Reveal style={{ textAlign: 'center', marginBottom: 72 }}>
          <p className="label-caps" style={{ marginBottom: 14 }}>{copy.servicesEyebrow}</p>
          <h2 style={{
            fontFamily: 'var(--font-display)',
            fontSize: 'clamp(32px, 4.5vw, 56px)', fontWeight: 700, lineHeight: 1.08,
            color: '#FFFFFF', marginBottom: 8,
          }}>{copy.servicesTitle}</h2>
          <h2 style={{
            fontFamily: 'var(--font-display)',
            fontSize: 'clamp(28px, 4vw, 50px)', fontWeight: 600, fontStyle: 'italic',
            background: 'var(--gold-gradient-h)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text',
            lineHeight: 1.1, marginBottom: 24,
          }}>{copy.servicesTitleAccent}</h2>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 0 }}>
            <div style={{ height: 1.5, width: 60, background: 'linear-gradient(to right, transparent, #FFFFFF)' }} />
            <div style={{ width: 7, height: 7, background: '#FFFFFF', transform: 'rotate(45deg)', margin: '0 8px' }} />
            <div style={{ height: 1.5, width: 60, background: 'linear-gradient(to left, transparent, #FFFFFF)' }} />
          </div>
        </Reveal>

        <div className="service-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: 18 }}>
          {homeServices.map((s, i) => (
            <ServiceCard key={i} service={s} index={i} onOpen={() => navigate(s.page)} />
          ))}
        </div>
      </section>

      {/* ── WHERE WE DRIVE ──
          The service document's own lists, on the home page rather than only
          on the service pages: a visitor who lands here should see the hotels
          we meet flights at and the places we tour, each one a tap from a
          booking, without having to go looking for them. */}
      <PlaceTabs
        eyebrow="Where we drive"
        title="The hotels, the venues,"
        accent="the neighbourhoods."
        groups={destinationGroups}
        serviceId="airport"
        navigate={navigate}
      />

      {/* ── WHAT THERE IS TO SEE ── */}
      <CategoryShowcase navigate={navigate} tone="band" />

      {/* ── ADDIS PHOTO FEATURE ── */}
      <section style={{ position: 'relative', height: 520, overflow: 'hidden' }}>
        <div style={{
          position: 'absolute', inset: 0,
          backgroundImage: `url(${copy.featureImage})`,
          backgroundSize: 'cover', backgroundPosition: 'center',
        }} />
        <div style={{ position: 'absolute', inset: 0, background: 'rgba(0,0,0,0.80)' }} />
        <div style={{ position: 'absolute', left: 0, top: '12%', height: '76%', width: 3, background: 'var(--gold-gradient)' }} />

        <div className="gutter" style={{ position: 'relative', maxWidth: 1380, margin: '0 auto', padding: '0 48px', height: '100%', display: 'flex', alignItems: 'center' }}>
          <Reveal variant="left" style={{ maxWidth: 580, paddingLeft: 32 }}>
            <div style={{ display: 'flex', gap: 3, color: 'var(--gold-bright)', fontSize: 13, marginBottom: 18 }}>
              {['★','★','★','★','★'].map((s,i)=><span key={i}>{s}</span>)}
            </div>
            <p className="label-caps" style={{ marginBottom: 12 }}>{copy.featureEyebrow}</p>
            <h2 style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(30px, 4vw, 50px)', fontWeight: 700, lineHeight: 1.1, marginBottom: 6, color: '#FFFFFF' }}>
              {copy.featureTitle}
            </h2>
            <h2 style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(26px, 3.5vw, 44px)', fontWeight: 600, fontStyle: 'italic', lineHeight: 1.1, marginBottom: 24, background: 'var(--gold-sheen)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text' }}>
              {copy.featureTitleAccent}
            </h2>
            <p style={{ color: 'rgba(255,255,255,0.6)', fontSize: 15, lineHeight: 1.8, marginBottom: 36 }}>
              {copy.featureText}
            </p>
            <button
              onClick={() => navigate('explore')}
              style={pillOutline}
              className="shine press"
              onMouseEnter={e => { e.currentTarget.style.background = 'rgba(255,255,255,0.1)' }}
              onMouseLeave={e => { e.currentTarget.style.background = 'transparent' }}
            >{t('Explore Addis')}</button>
          </Reveal>
        </div>
      </section>

      {/* ── VEHICLES ── */}
      <section style={{ padding: '112px 48px', maxWidth: 1380, margin: '0 auto' }}>
        <Reveal style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: 60, flexWrap: 'wrap', gap: 24 }}>
          <div>
            <p className="label-caps" style={{ marginBottom: 12 }}>{copy.fleetEyebrow}</p>
            <h2 style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(28px, 4vw, 46px)', fontWeight: 700, color: '#FFFFFF', lineHeight: 1.1, marginBottom: 2 }}>{copy.fleetTitle}</h2>
            <h2 style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(26px, 3.5vw, 42px)', fontWeight: 600, fontStyle: 'italic', background: 'var(--gold-gradient-h)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text', lineHeight: 1.1 }}>{copy.fleetTitleAccent}</h2>
          </div>
          <button style={pillOutline} className="shine press" onClick={() => navigate('booking')}
            onMouseEnter={e => { e.currentTarget.style.background = 'rgba(255,255,255,0.1)' }}
            onMouseLeave={e => { e.currentTarget.style.background = 'transparent' }}
          >{t('Request a Vehicle')}</button>
        </Reveal>

        <div className="fleet-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: 18 }}>
          {fleet.map((v, i) => (
            <VehicleCard
              key={v.id}
              vehicle={v}
              index={i}
              onBook={() => {
                setBookingIntent({ vehicleClass: v.classId })
                navigate('booking')
              }}
            />
          ))}
        </div>
      </section>


      {/* ── PARTNER CTA SPLIT ── */}
      <section style={{ padding: '96px 48px' }}>
        <div style={{ maxWidth: 1200, margin: '0 auto' }}>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 2 }}>
            <div style={{ background: 'var(--gold-gradient)', padding: '60px 52px', position: 'relative' }}>
              <p style={{ fontFamily: 'var(--font-body)', fontSize: 9, fontWeight: 700, letterSpacing: '0.25em', textTransform: 'uppercase', color: 'rgba(0,0,0,0.5)', marginBottom: 14 }}>{t('For Passengers')}</p>
              <h3 style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(24px,3vw,36px)', fontWeight: 700, color: 'var(--ink)', lineHeight: 1.15, marginBottom: 16 }}>
                {copy.passengerTitle.split('\n').map((line, i) => (
                  <span key={i}>{i > 0 && <br />}{line}</span>
                ))}
              </h3>
              <p style={{ fontSize: 14, color: 'rgba(0,0,0,0.62)', lineHeight: 1.75, marginBottom: 36 }}>
                {copy.passengerText}
              </p>
              <button onClick={() => navigate('booking')} style={{
                background: 'var(--ink)', color: '#FFFFFF', border: 'none', cursor: 'pointer',
                fontFamily: 'var(--font-body)', fontSize: 11, fontWeight: 800,
                letterSpacing: '0.18em', textTransform: 'uppercase',
                padding: '13px 30px', borderRadius: '50px',
                transition: 'background 0.2s',
              }}>{t('Book a Ride')}</button>
            </div>

            <div style={{ background: 'var(--surface-2)', padding: '60px 52px', border: '1px solid rgba(255,255,255,0.15)', position: 'relative' }}>
              <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: 2, background: 'var(--gold-gradient)' }} />
              <p className="label-caps" style={{ marginBottom: 14 }}>{t('For Partners')}</p>
              <h3 style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(24px,3vw,36px)', fontWeight: 700, color: '#FFFFFF', lineHeight: 1.15, marginBottom: 6 }}>
                {t('Grow With')}
              </h3>
              <h3 style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(22px,2.8vw,34px)', fontWeight: 600, fontStyle: 'italic', background: 'var(--gold-gradient-h)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text', lineHeight: 1.15, marginBottom: 16 }}>
                {t('Addis Limo.')}
              </h3>
              <p style={{ fontSize: 14, color: 'rgba(255,255,255,0.72)', lineHeight: 1.75, marginBottom: 36 }}>
                {copy.partnerText}
              </p>
              <button onClick={() => navigate('about')} style={pillOutline}
                onMouseEnter={e => { e.currentTarget.style.background = 'rgba(255,255,255,0.1)' }}
                onMouseLeave={e => { e.currentTarget.style.background = 'transparent' }}
              >{t('Become a Partner')}</button>
            </div>
          </div>
        </div>
      </section>

      <style>{`
        @keyframes marqueeLeft  { from { transform: translateX(0) } to { transform: translateX(-50%) } }
        @keyframes marqueeRight { from { transform: translateX(-50%) } to { transform: translateX(0) } }
        @media(max-width:720px){
          section>div>div[style*="grid-template-columns: 1fr 1fr"]{grid-template-columns:1fr!important}
        }
      `}</style>
    </div>
  )
}

/**
 * A service card that tips towards the pointer, with its contents standing
 * off the card face so the tilt reads as depth rather than a skew.
 */
function ServiceCard({ service, index, onOpen }: { service: HomeService; index: number; onOpen: () => void }) {
  const tilt = useTilt({ max: 7 })
  const active = tilt.active

  return (
    <Reveal variant="lift" index={index}>
      <div
        ref={tilt.ref}
        {...tilt.handlers}
        className={tilt.className}
        onClick={onOpen}
        onKeyDown={(e) => (e.key === 'Enter' || e.key === ' ') && (e.preventDefault(), onOpen())}
        role="button"
        tabIndex={0}
        style={{ ...raisedCard(active), padding: '34px 30px 30px', cursor: 'pointer', height: '100%' }}
      >
        <span aria-hidden="true" className="tilt-sheen" />
        <div style={cardTopRule(active)} />

        <div className="tilt-layer">
          <div style={{ fontSize: 24, marginBottom: 18, color: '#FFFFFF', opacity: active ? 1 : 0.5, transition: 'opacity 0.3s' }}>{service.icon}</div>

          <h3 style={{ fontFamily: 'var(--font-display)', fontSize: 20, fontWeight: 700, lineHeight: 1.25, margin: '0 0 10px', color: '#FFFFFF' }}>
            {service.title}
          </h3>

          <p style={{ color: 'rgba(255,255,255,0.6)', fontSize: 13, lineHeight: 1.7, margin: 0 }}>{service.subtitle}</p>

          {/* Sits in the flow so the card does not resize on hover. */}
          <p
            style={{
              color: '#FFFFFF', fontSize: 10.5, fontWeight: 700,
              letterSpacing: '0.14em', textTransform: 'uppercase',
              margin: '22px 0 0',
              opacity: active ? 1 : 0,
              transform: active ? 'translateX(0)' : 'translateX(-6px)',
              transition: 'opacity 0.3s, transform 0.3s',
            }}
          >
            {t('Learn More →')}
          </p>
        </div>
      </div>
    </Reveal>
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

