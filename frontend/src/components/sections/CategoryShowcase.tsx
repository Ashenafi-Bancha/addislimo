import type { Page } from '@/app/routes'
import Reveal from '@/components/ui/Reveal'
import { categories, type Category } from '@/data/destinations'
import { useContent } from '@/features/cms'
import { t } from '@/features/i18n'

interface CategoryShowcaseProps {
  /** Which categories to show. Omit for all of them. */
  cats?: Category[]
  eyebrow?: string
  title?: string
  navigate: (page: Page) => void
  /** `plain` sits on the page; `band` gets its own darker strip. */
  tone?: 'plain' | 'band'
}

/**
 * What there is to see, by category.
 *
 * It used to lead with a count per category. The client asked for the numbers
 * to go, and they were the weakest part of it: a figure invites arithmetic —
 * a reader who counts eighteen museums and finds seventeen has been given a
 * reason to doubt everything else on the page. The categories carry
 * themselves.
 *
 * An empty category is still dropped, which is the one thing the count was
 * genuinely useful for: a tab advertising nothing is worse than no tab.
 *
 * Used on the home page and on the Tours & Experiences service page, which is
 * why it takes its heading as a prop rather than owning one.
 */
export default function CategoryShowcase({
  cats,
  eyebrow = 'What there is to see',
  title,
  navigate,
  tone = 'plain',
}: CategoryShowcaseProps) {
  const destinations = useContent('destinations')
  const shown = cats ?? categories.filter((c) => c.id !== 'all').map((c) => c.id as Category)
  const labelFor = (id: Category) => categories.find((c) => c.id === id)?.label ?? id

  return (
    <section
      style={{
        padding: '80px 32px',
        background: tone === 'band' ? 'var(--charcoal)' : 'transparent',
        borderTop: tone === 'band' ? '1px solid rgba(255,255,255,0.06)' : 'none',
      }}
    >
      <div style={{ maxWidth: 1240, margin: '0 auto' }}>
        <Reveal>
          <p className="label-caps" style={{ color: 'var(--gold)', marginBottom: 14 }}>{t(eyebrow)}</p>
          <h2
            style={{
              fontFamily: 'var(--font-display)',
              fontSize: 'clamp(26px, 3.4vw, 42px)',
              fontWeight: 700,
              color: '#FFFFFF',
              lineHeight: 1.12,
              margin: '0 0 28px',
            }}
          >
            {t(title ?? 'Across the city.')}
          </h2>
        </Reveal>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(190px, 1fr))', gap: 14 }}>
          {shown.map((cat, i) => {
            const n = destinations.filter((d) => d.cat === cat).length
            if (n === 0) return null
            return (
              <Reveal key={cat} variant="lift" index={i % 6}>
                <button
                  onClick={() => navigate('explore')}
                  className="lift arrow-host"
                  style={{
                    width: '100%',
                    height: '100%',
                    textAlign: 'left',
                    cursor: 'pointer',
                    padding: '20px 22px',
                    borderRadius: 12,
                    background: 'var(--surface)',
                    border: '1px solid rgba(255,255,255,0.09)',
                  }}
                  onMouseEnter={(e) => { e.currentTarget.style.borderColor = 'var(--gold-muted)' }}
                  onMouseLeave={(e) => { e.currentTarget.style.borderColor = 'rgba(255,255,255,0.09)' }}
                >
                  <span
                    style={{
                      display: 'block',
                      fontFamily: 'var(--font-display)',
                      fontSize: 18,
                      fontWeight: 600,
                      color: '#FFFFFF',
                      marginBottom: 5,
                      lineHeight: 1.25,
                    }}
                  >
                    {t(labelFor(cat))}
                  </span>
                  <span style={{ display: 'block', fontSize: 11.5, color: 'rgba(255,255,255,0.48)' }}>
                    {t('See them all')} <span className="arrow-slide">→</span>
                  </span>
                </button>
              </Reveal>
            )
          })}
        </div>
      </div>
    </section>
  )
}
