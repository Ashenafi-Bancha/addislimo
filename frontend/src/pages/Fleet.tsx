import type { Page } from '@/app/routes'
import FleetGrid from '@/components/sections/FleetGrid'
import Reveal from '@/components/ui/Reveal'
import { pillGold, pillOutline } from '@/components/ui/buttonStyles'
import { vehicleClasses } from '@/data/vehicle-classes'
import { useContent } from '@/features/cms'
import { t, tf } from '@/features/i18n'

interface Props { navigate: (p: Page) => void }

/**
 * The whole fleet on one page.
 *
 * The home page shows the cars as one section among many; this is the page a
 * reader reaches when the cars are the reason they came. It adds what the
 * home section leaves out: the classes those ten cars belong to, since the
 * price and the seat limit are attached to the class rather than the car.
 */
export default function Fleet({ navigate }: Props) {
  const fleet = useContent('fleet')

  return (
    <div style={{ background: 'var(--ink)', minHeight: '100vh', paddingTop: 'var(--nav-h)' }}>
      {/* Header */}
      <section
        style={{
          padding: '72px 32px 64px',
          borderBottom: '1px solid rgba(255,255,255,0.1)',
          background: 'var(--surface)',
        }}
      >
        <div style={{ maxWidth: 1280, margin: '0 auto' }}>
          <Reveal>
            <p className="label-caps" style={{ color: 'var(--gold)', marginBottom: 16 }}>{t('Our Fleet')}</p>
            <h1
              style={{
                fontFamily: 'var(--font-display)',
                fontSize: 'clamp(36px, 5vw, 64px)',
                fontWeight: 700,
                lineHeight: 1.05,
                marginBottom: 16,
                background: 'var(--gold-gradient-h)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                backgroundClip: 'text',
              }}
            >
              {t('Every Car We Run,')}<br /><em>{t('Photographed.')}</em>
            </h1>
            <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 24 }}>
              <div style={{ height: 1, width: 56, background: 'linear-gradient(to right, transparent, #FFFFFF)' }} />
              <span style={{ color: '#FFFFFF', fontSize: 10 }}>✦</span>
              <div style={{ height: 1, width: 56, background: 'linear-gradient(to left, transparent, #FFFFFF)' }} />
            </div>
            <p style={{ fontSize: 17, color: 'rgba(255,255,255,0.82)', maxWidth: 620, lineHeight: 1.75 }}>
              {t('From an executive sedan to a stretch limousine and a twenty-eight seat coach. Every car below is one of ours, and choosing one here carries it into the booking form.')}
            </p>
          </Reveal>
        </div>
      </section>

      {/* The cars */}
      <section style={{ padding: '72px 48px', maxWidth: 1380, margin: '0 auto' }}>
        <FleetGrid navigate={navigate} />
      </section>

      {/* The classes the cars belong to */}
      <section
        style={{
          padding: '80px 32px',
          background: 'var(--charcoal)',
          borderTop: '1px solid rgba(255,255,255,0.06)',
        }}
      >
        <div style={{ maxWidth: 1280, margin: '0 auto' }}>
          <Reveal>
            <p className="label-caps" style={{ color: 'var(--gold)', marginBottom: 14 }}>{t('How we price it')}</p>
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
              {t('You book a class, not a number plate.')}
            </h2>
            <p style={{ fontSize: 15, color: 'rgba(255,255,255,0.7)', maxWidth: 620, lineHeight: 1.7, margin: '0 0 32px' }}>
              {t('The exact car comes from our partner network on the day, matched to the class you choose. Several of the cars above share a class.')}
            </p>
          </Reveal>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(210px, 1fr))', gap: 14 }}>
            {vehicleClasses.map((c, i) => {
              const cars = fleet.filter((v) => v.classId === c.id).length
              return (
                <Reveal key={c.id} variant="lift" index={i % 6}>
                  <div
                    className="lift"
                    style={{
                      height: '100%',
                      padding: '20px 22px',
                      borderRadius: 12,
                      background: 'var(--surface)',
                      border: '1px solid rgba(255,255,255,0.09)',
                    }}
                  >
                    <span aria-hidden="true" style={{ fontSize: 24, display: 'block', marginBottom: 10 }}>{c.img}</span>
                    <span
                      style={{
                        display: 'block',
                        fontFamily: 'var(--font-display)',
                        fontSize: 17,
                        fontWeight: 600,
                        color: '#FFFFFF',
                        marginBottom: 5,
                        lineHeight: 1.25,
                      }}
                    >
                      {t(c.label)}
                    </span>
                    <span style={{ display: 'block', fontSize: 12, color: 'rgba(255,255,255,0.56)', marginBottom: 4 }}>
                      {tf('{capacity} passengers', { capacity: c.capacity })}
                    </span>
                    <span style={{ display: 'block', fontSize: 11.5, color: 'rgba(255,255,255,0.44)' }}>
                      {cars === 1 ? t('1 car in this class') : tf('{n} cars in this class', { n: cars })}
                    </span>
                  </div>
                </Reveal>
              )
            })}
          </div>
        </div>
      </section>

      {/* Close */}
      <section style={{ padding: '80px 32px 100px', textAlign: 'center' }}>
        <Reveal>
          <h2
            style={{
              fontFamily: 'var(--font-display)',
              fontSize: 'clamp(24px, 3vw, 36px)',
              fontWeight: 700,
              color: '#FFFFFF',
              margin: '0 0 24px',
            }}
          >
            {t('Not sure which one you need?')}
          </h2>
          <div style={{ display: 'flex', gap: 14, justifyContent: 'center', flexWrap: 'wrap' }}>
            <button className="shine press cta-glow" style={pillGold} onClick={() => navigate('booking')}>
              {t('Book Your Ride')}
            </button>
            <button
              className="shine press"
              style={pillOutline}
              onClick={() => navigate('contact')}
              onMouseEnter={(e) => { e.currentTarget.style.background = 'rgba(255,255,255,0.1)' }}
              onMouseLeave={(e) => { e.currentTarget.style.background = 'transparent' }}
            >
              {t('Talk to us')}
            </button>
          </div>
        </Reveal>
      </section>
    </div>
  )
}
