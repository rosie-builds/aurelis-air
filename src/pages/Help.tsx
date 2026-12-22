import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { FAQS, FAQ_CATEGORIES } from '../data/content'
import { useI18n } from '../i18n'

export default function Help() {
  const { t, L } = useI18n()
  const [q, setQ] = useState('')
  const [cat, setCat] = useState('all')
  const [open, setOpen] = useState<string | null>('f1')

  const results = useMemo(() => {
    const needle = q.trim().toLowerCase()
    return FAQS.filter((f) => {
      if (cat !== 'all' && f.cat !== cat) return false
      if (!needle) return true
      return (L(f.q) + ' ' + L(f.a)).toLowerCase().includes(needle)
    })
  }, [q, cat, L])

  return (
    <div className="page">
      <div className="hero-page">
        <div className="container">
          <div className="crumbs">
            <Link to="/">{t('brand.name')}</Link> <span>/</span> <span>{t('nav.help')}</span>
          </div>
          <h1 className="h2">{t('help.title')}</h1>
          <p className="lede" style={{ marginTop: 10 }}>{t('help.sub')}</p>

          <div className="card" style={{ marginTop: 24, padding: 8, maxWidth: 640 }}>
            <div className="row" style={{ gap: 8, padding: 6 }}>
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" style={{ marginInlineStart: 8 }}>
                <circle cx="11" cy="11" r="7" />
                <path d="M16.5 16.5 21 21" />
              </svg>
              <input
                className="inp"
                style={{ border: 0, background: 'transparent', padding: '8px 4px' }}
                placeholder={t('help.search')}
                value={q}
                onChange={(e) => setQ(e.target.value)}
                aria-label={t('help.search')}
              />
            </div>
          </div>
        </div>
      </div>

      <div className="container" style={{ padding: '30px 0 90px' }}>
        <div className="row wrap" style={{ gap: 8, marginBottom: 22 }}>
          <button className={`btn btn-sm ${cat === 'all' ? 'btn-primary' : 'btn-ghost'}`} onClick={() => setCat('all')}>
            {t('help.all')}
          </button>
          {FAQ_CATEGORIES.map((c) => (
            <button key={c.id} className={`btn btn-sm ${cat === c.id ? 'btn-primary' : 'btn-ghost'}`} onClick={() => setCat(c.id)}>
              {L(c.label)}
            </button>
          ))}
        </div>

        <div className="row between" style={{ marginBottom: 10 }}>
          <span className="tiny muted">
            {results.length} {t('help.results')}
          </span>
        </div>

        <div className="card pad" style={{ padding: '8px 26px' }}>
          {results.length === 0 && <p className="muted" style={{ padding: '24px 0' }}>{t('help.noResults')}</p>}
          {results.map((f) => (
            <div className="faq-item" key={f.id}>
              <button className="faq-q" onClick={() => setOpen(open === f.id ? null : f.id)} aria-expanded={open === f.id}>
                <span>{L(f.q)}</span>
                <span className="faq-plus" style={{ transform: open === f.id ? 'rotate(45deg)' : 'none' }}>
                  +
                </span>
              </button>
              {open === f.id && <div className="faq-a">{L(f.a)}</div>}
            </div>
          ))}
        </div>

        <div className="card pad" style={{ marginTop: 26 }}>
          <div className="row between wrap" style={{ gap: 16 }}>
            <div>
              <h3 className="h3">{t('help.stillStuck')}</h3>
              <p className="muted tiny" style={{ marginTop: 6, maxWidth: 560 }}>{t('help.stillStuckBody')}</p>
            </div>
            <div className="stack" style={{ gap: 6, fontSize: 13.5 }}>
              <span><strong>{t('help.contact')}:</strong> help@aurelis.example</span>
              <span className="muted">+00 000 000 0000</span>
              <Link to="/manage" className="link-arrow" style={{ marginTop: 6 }}>
                {t('nav.manage')} <span className="a">→</span>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
