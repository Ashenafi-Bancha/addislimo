import { useEffect, useRef, useState } from 'react'
import type { Page } from '@/app/routes'
import brandLogo from '@/assets/images/addis-limo-logo.webp'
import { serviceCatalog } from '@/data/service-catalog'
import { mainNav as links, primaryCta, site } from '@/config/site'
import { useScrolled } from '@/hooks'
import LanguageSwitcher from '@/components/ui/LanguageSwitcher'
import { t } from '@/features/i18n'

interface NavProps { current: Page; navigate: (p: Page) => void }

export default function Nav({ current, navigate }: NavProps) {
  const scrolled = useScrolled(40)
  const [open, setOpen] = useState(false)

  return (
    <header data-scrolled={scrolled} style={{
      position: 'fixed', top: 0, left: 0, right: 0, zIndex: 100,
      background: scrolled ? 'rgba(0,0,0,0.94)' : 'rgba(0,0,0,0.72)',
      backdropFilter: 'blur(16px)',
      WebkitBackdropFilter: 'blur(16px)',
      borderBottom: '1px solid rgba(255,255,255,0.18)',
      transition: 'background 0.3s',
    }}>
      <div className="nav-bar" style={{ maxWidth: 1380, margin: '0 auto', padding: '0 32px' }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', height: scrolled ? 'var(--nav-h-scrolled)' : 'var(--nav-h)', transition: 'height 0.3s cubic-bezier(0.22, 1, 0.36, 1)' }}>

          {/* Logo. The artwork carries the name and the tagline, so the header
              sets it alone: a second "Addis Limo" in type beside it would read
              as the name twice. Its height is a token (--nav-logo-h), shared
              with the bar's own height so the two cannot drift apart, and it
              steps down with the bar on scroll. */}
          <button onClick={() => navigate('home')} aria-label={`${site.name} — ${t('home')}`} style={{ background: 'none', border: 'none', cursor: 'pointer', display: 'flex', alignItems: 'center', padding: 0, flexShrink: 0 }}>
            <img src={brandLogo} alt={site.name} className="nav-logo" width={711} height={160} fetchPriority="high" />
          </button>

          {/* Desktop nav links. "Services" carries the whole catalogue: eleven
              services is too many for a header, and a visitor who wants the
              wedding car should not have to guess which page it is on. */}
          <nav style={{ display: 'flex', alignItems: 'center', gap: 22 }} className="hide-mobile">
            {links.map(l => (
              l.page === 'services' ? (
                <ServicesMenu key={l.page} label={l.label} current={current} navigate={navigate} />
              ) : (
                <button key={l.page} onClick={() => navigate(l.page)} className="nav-link" data-active={current === l.page} style={{
                  background: 'none', border: 'none', cursor: 'pointer',
                  fontFamily: 'var(--font-body)', fontSize: 11, fontWeight: 600,
                  letterSpacing: '0.1em', textTransform: 'uppercase',
                  color: current === l.page ? '#FFFFFF' : '#FFFFFF',
                  opacity: current === l.page ? 1 : 0.82,
                  transition: 'color 0.2s, opacity 0.2s', padding: 0,
                }}
                  onMouseEnter={e => { (e.currentTarget as HTMLElement).style.color = '#FFFFFF'; (e.currentTarget as HTMLElement).style.opacity = '1' }}
                  onMouseLeave={e => { if (current !== l.page) { (e.currentTarget as HTMLElement).style.color = '#FFFFFF'; (e.currentTarget as HTMLElement).style.opacity = '0.82' } }}
                >{t(l.label)}</button>
              )
            ))}
          </nav>

          {/* Right: language + CTA */}
          <div style={{ display: 'flex', alignItems: 'center', gap: 12 }} className="hide-mobile">
            <LanguageSwitcher />
            <button
              onClick={() => navigate(primaryCta.page)}
              style={{
                background: 'var(--gold-gradient)',
                color: 'var(--ink)',
                border: 'none', cursor: 'pointer',
                fontFamily: 'var(--font-body)', fontSize: 11, fontWeight: 800,
                letterSpacing: '0.16em', textTransform: 'uppercase',
                padding: '10px 24px',
                borderRadius: '50px',
                boxShadow: '0 2px 20px rgba(255,255,255,0.12)',
                transition: 'box-shadow 0.2s, transform 0.15s',
              }}
              onMouseEnter={e => { e.currentTarget.style.boxShadow = '0 4px 32px rgba(255,255,255,0.18)'; e.currentTarget.style.transform = 'translateY(-1px)' }}
              onMouseLeave={e => { e.currentTarget.style.boxShadow = '0 2px 20px rgba(255,255,255,0.12)'; e.currentTarget.style.transform = 'translateY(0)' }}
            >
              {t(primaryCta.label)}
            </button>
          </div>

          {/* Mobile: a compact booking CTA sits beside the hamburger, so the
              primary action is reachable without opening the menu. */}
          <div className="show-mobile nav-mobile-actions" style={{ display: 'none', alignItems: 'center', gap: 14 }}>
            <LanguageSwitcher compact />
            <button
              className="nav-mobile-cta"
              onClick={() => navigate(primaryCta.page)}
              style={{
                background: 'var(--gold-gradient)',
                color: 'var(--ink)',
                border: 'none', cursor: 'pointer',
                fontFamily: 'var(--font-body)', fontSize: 10, fontWeight: 800,
                letterSpacing: '0.14em', textTransform: 'uppercase',
                padding: '10px 18px',
                borderRadius: 50,
                boxShadow: '0 2px 16px rgba(255,255,255,0.14)',
                whiteSpace: 'nowrap',
              }}
            >{t(primaryCta.label)}</button>

            <button onClick={() => setOpen(!open)} style={{ background: 'none', border: 'none', cursor: 'pointer', display: 'flex', flexDirection: 'column', gap: 5, padding: 4 }} aria-label={t('Menu')} aria-expanded={open}>
              {[0,1,2].map(i => <span key={i} style={{ display: 'block', width: 22, height: 2, background: '#FFFFFF' }} />)}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile menu */}
      {open && (
        <div style={{ background: 'rgba(0,0,0,0.97)', borderTop: '1px solid rgba(255,255,255,0.2)', padding: '20px 32px 28px' }}>
          {links.map(l => (
            <div key={l.page}>
              <button onClick={() => { navigate(l.page); setOpen(false) }} style={{
                display: 'block', width: '100%', textAlign: 'left',
                background: 'none', border: 'none', cursor: 'pointer',
                fontFamily: 'var(--font-body)', fontSize: 13, fontWeight: 600,
                color: current === l.page ? '#FFFFFF' : '#FFFFFF',
                padding: '12px 0', letterSpacing: '0.08em', textTransform: 'uppercase',
                borderBottom: '1px solid rgba(255,255,255,0.07)',
              }}>{t(l.label)}</button>

              {/* There is no hover on a phone, so the services are simply
                  listed under their heading rather than hidden behind one. */}
              {l.page === 'services' && (
                <div style={{ padding: '4px 0 10px 14px', borderLeft: '1px solid var(--gold-muted)', marginLeft: 2 }}>
                  {serviceCatalog.map(svc => (
                    <button
                      key={svc.slug}
                      onClick={() => { navigate(`service-${svc.slug}` as Page); setOpen(false) }}
                      style={{
                        display: 'block', width: '100%', textAlign: 'left',
                        background: 'none', border: 'none', cursor: 'pointer',
                        fontFamily: 'var(--font-body)', fontSize: 12.5,
                        color: 'rgba(255,255,255,0.72)', padding: '9px 0',
                      }}
                    >{t(svc.title)}</button>
                  ))}
                </div>
              )}
            </div>
          ))}
          <button onClick={() => { navigate(primaryCta.page); setOpen(false) }} style={{
            marginTop: 18, width: '100%', borderRadius: '50px',
            background: 'var(--gold-gradient)', color: 'var(--ink)',
            border: 'none', cursor: 'pointer',
            fontFamily: 'var(--font-body)', fontSize: 12, fontWeight: 800,
            letterSpacing: '0.16em', textTransform: 'uppercase', padding: '14px 0',
          }}>{t(primaryCta.label)}</button>
        </div>
      )}

      <style>{`
        @media(max-width:1240px){.hide-mobile{display:none!important}.show-mobile{display:flex!important}}
        @media(min-width:1241px){.show-mobile{display:none!important}}
      `}</style>
    </header>
  )
}

/**
 * The Services menu.
 *
 * Opens on hover, as asked, but hover is not the only way in: the button
 * toggles on click for a touch screen, Escape closes it, and it closes when
 * focus leaves the group so a keyboard can pass through without trapping.
 * The close is delayed a moment because the pointer has to cross a gap
 * between the button and the panel, and a menu that vanishes mid-reach is
 * worse than no menu.
 */
function ServicesMenu({
  label,
  current,
  navigate,
}: {
  label: string
  current: Page
  navigate: (p: Page) => void
}) {
  const [open, setOpen] = useState(false)
  const closeTimer = useRef<number | undefined>(undefined)
  const wrapRef = useRef<HTMLDivElement>(null)

  const show = () => {
    window.clearTimeout(closeTimer.current)
    setOpen(true)
  }
  const hide = () => {
    window.clearTimeout(closeTimer.current)
    closeTimer.current = window.setTimeout(() => setOpen(false), 160)
  }

  useEffect(() => () => window.clearTimeout(closeTimer.current), [])

  const go = (page: Page) => {
    window.clearTimeout(closeTimer.current)
    setOpen(false)
    navigate(page)
  }

  const onServicePage = current === 'services' || current.startsWith('service-')

  return (
    <div
      ref={wrapRef}
      style={{ position: 'relative' }}
      onMouseEnter={show}
      onMouseLeave={hide}
      onFocus={show}
      onBlur={(e) => {
        if (!wrapRef.current?.contains(e.relatedTarget as Node)) setOpen(false)
      }}
      onKeyDown={(e) => {
        if (e.key === 'Escape') setOpen(false)
      }}
    >
      <button
        onClick={() => (open ? go('services') : setOpen(true))}
        className="nav-link"
        data-active={onServicePage}
        aria-expanded={open}
        aria-haspopup="true"
        style={{
          display: 'inline-flex', alignItems: 'center', gap: 6,
          background: 'none', border: 'none', cursor: 'pointer',
          fontFamily: 'var(--font-body)', fontSize: 11, fontWeight: 600,
          letterSpacing: '0.1em', textTransform: 'uppercase',
          color: '#FFFFFF', opacity: onServicePage || open ? 1 : 0.82,
          transition: 'opacity 0.2s', padding: 0,
        }}
      >
        {t(label)}
        <svg width="8" height="5" viewBox="0 0 9 6" fill="none" aria-hidden="true"
          style={{ transition: 'transform 0.2s', transform: open ? 'rotate(180deg)' : 'none', opacity: 0.7 }}>
          <path d="M1 1.25 4.5 4.75 8 1.25" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </button>

      {open && (
        <div
          role="menu"
          className="services-menu menu-pop"
          style={{
            position: 'absolute', top: 'calc(100% + 14px)', left: '50%', transform: 'translateX(-50%)',
            zIndex: 200, width: 'min(92vw, 560px)',
            padding: 10,
            borderRadius: 14,
            background: 'var(--surface-2)',
            border: '1px solid rgba(255,255,255,0.14)',
            boxShadow: '0 24px 60px rgba(0,0,0,0.75)',
            display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 2,
          }}
        >
          {serviceCatalog.map((svc, i) => {
            const page = `service-${svc.slug}` as Page
            const active = current === page
            return (
              <button
                key={svc.slug}
                role="menuitem"
                className="stagger-in arrow-host"
                onClick={() => go(page)}
                style={{
                  ['--stagger-index' as string]: i,
                  textAlign: 'left', cursor: 'pointer',
                  background: active ? 'rgba(255,255,255,0.07)' : 'none',
                  border: 'none', borderRadius: 9, padding: '11px 13px',
                  transition: 'background 0.15s',
                }}
                onMouseEnter={(e) => { e.currentTarget.style.background = 'rgba(255,255,255,0.07)' }}
                onMouseLeave={(e) => { e.currentTarget.style.background = active ? 'rgba(255,255,255,0.07)' : 'transparent' }}
              >
                <span style={{
                  display: 'block', fontFamily: 'var(--font-body)', fontSize: 12.5,
                  fontWeight: 700, color: '#FFFFFF', marginBottom: 3, letterSpacing: '0.01em',
                }}>{t(svc.title)}</span>
                <span style={{ display: 'block', fontSize: 11.5, color: 'rgba(255,255,255,0.55)', lineHeight: 1.45 }}>
                  {t(svc.tagline)}
                </span>
              </button>
            )
          })}

          <button
            role="menuitem"
            onClick={() => go('services')}
            style={{
              gridColumn: '1 / -1', marginTop: 4,
              textAlign: 'center', cursor: 'pointer',
              background: 'none', border: 'none', borderTop: '1px solid rgba(255,255,255,0.1)',
              padding: '13px 0 6px',
              fontFamily: 'var(--font-body)', fontSize: 10.5, fontWeight: 700,
              letterSpacing: '0.16em', textTransform: 'uppercase', color: 'var(--gold)',
            }}
          >
            {t('See all services')}
          </button>
        </div>
      )}
    </div>
  )
}
