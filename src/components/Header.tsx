import { useEffect, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { useI18n, useTheme } from '../i18n'

const NAV = [
  { to: '/search', key: 'nav.book' },
  { to: '/destinations', key: 'nav.destinations' },
  { to: '/route-map', key: 'nav.map' },
  { to: '/onboard', key: 'nav.onboard' },
  { to: '/loyalty', key: 'nav.loyalty' },
  { to: '/help', key: 'nav.help' },
]

const SHEET = [
  ...NAV,
  { to: '/fleet', key: 'nav.fleet' },
  { to: '/status', key: 'nav.status' },
  { to: '/baggage', key: 'nav.baggage' },
  { to: '/manage', key: 'nav.manage' },
  { to: '/legal', key: 'foot.legal' },
]

function Mark() {
  return (
    <svg className="mark" viewBox="0 0 64 64" aria-hidden="true">
      <rect width="64" height="64" rx="16" fill="currentColor" opacity="0.12" />
      <path d="M12 41c6-10 14-15 20-15s14 5 20 15" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
      <path d="M19 41h26" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
      <circle cx="32" cy="22" r="4" fill="currentColor" />
    </svg>
  )
}

export default function Header() {
  const { t, toggleLang, lang } = useI18n()
  const { theme, toggle } = useTheme()
  const [solid, setSolid] = useState(false)
  const [open, setOpen] = useState(false)
  const loc = useLocation()
  const overHero = loc.pathname === '/'

  useEffect(() => {
    const onScroll = () => setSolid(window.scrollY > 32)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    setOpen(false)
  }, [loc.pathname])

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [open])

  return (
    <>
      <header className={`site-header ${overHero && !solid ? 'over-hero' : 'solid'}`}>
        <div className="container">
          <Link to="/" className="brand" aria-label="AURELIS AIR">
            <Mark />
            <span>
              {t('brand.name')}
              <small>{t('brand.air')}</small>
            </span>
          </Link>

          <nav className="nav" aria-label="Main">
            {NAV.map((n) => (
              <NavLink key={n.to} to={n.to} className={({ isActive }) => (isActive ? 'active' : '')}>
                {t(n.key)}
              </NavLink>
            ))}
          </nav>

          <div className="header-actions">
            <button className="icon-btn lang-btn" onClick={toggleLang} aria-label={t('lang.toggle')}>
              {lang === 'en' ? 'العربية' : 'English'}
            </button>
            <button className="icon-btn" onClick={toggle} aria-label={t('theme.toggle')}>
              {theme === 'light' ? (
                <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7">
                  <path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8Z" />
                </svg>
              ) : (
                <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7">
                  <circle cx="12" cy="12" r="4" />
                  <path d="M12 2v2M12 20v2M2 12h2M20 12h2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M19.1 4.9l-1.4 1.4M6.3 17.7l-1.4 1.4" />
                </svg>
              )}
            </button>
            <Link to="/manage" className="btn btn-sm btn-quiet hide-sm" style={{ marginInlineStart: 4 }}>
              {t('nav.manage')}
            </Link>
            <button className="icon-btn burger" onClick={() => setOpen(true)} aria-label={t('nav.menu')}>
              <svg width="18" height="18" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.8">
                <path d="M4 7h16M4 12h16M4 17h16" />
              </svg>
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {open && (
          <motion.div
            className="menu-sheet"
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.28 }}
          >
            <div className="sheet-top">
              <span className="brand">
                <Mark />
                <span>
                  {t('brand.name')}
                  <small>{t('brand.air')}</small>
                </span>
              </span>
              <button className="icon-btn" onClick={() => setOpen(false)} aria-label={t('nav.close')}>
                <svg width="18" height="18" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.8">
                  <path d="M6 6l12 12M18 6L6 18" />
                </svg>
              </button>
            </div>
            {SHEET.map((n, i) => (
              <motion.div
                key={n.to}
                initial={{ opacity: 0, x: -14 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.04 * i, duration: 0.35 }}
              >
                <Link to={n.to} className="sheet-link">
                  {t(n.key)}
                  <span aria-hidden="true">→</span>
                </Link>
              </motion.div>
            ))}
            <div className="row" style={{ marginTop: 26, gap: 10 }}>
              <button className="btn btn-ghost btn-sm" onClick={toggleLang}>
                {lang === 'en' ? 'العربية' : 'English'}
              </button>
              <button className="btn btn-ghost btn-sm" onClick={toggle}>
                {theme === 'light' ? 'Dark' : 'Light'}
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
