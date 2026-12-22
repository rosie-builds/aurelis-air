import { Link } from 'react-router-dom'
import { FLEET } from '../data/content'
import { useI18n } from '../i18n'
import { Reveal } from '../components/Reveal'

export default function Fleet() {
  const { t, L } = useI18n()

  return (
    <div className="page">
      <div className="hero-page">
        <div className="container">
          <div className="crumbs">
            <Link to="/">{t('brand.name')}</Link> <span>/</span> <span>{t('nav.fleet')}</span>
          </div>
          <h1 className="h2">{t('fleet.title')}</h1>
          <p className="lede" style={{ marginTop: 10 }}>{t('fleet.sub')}</p>
        </div>
      </div>

      <div className="container" style={{ padding: '34px 0 90px' }}>
        <div className="stack" style={{ gap: 26 }}>
          {FLEET.map((a, i) => (
            <Reveal key={a.id} delay={i * 0.06}>
              <article className="card" style={{ overflow: 'hidden' }}>
                <div className="grid" style={{ gridTemplateColumns: '1.25fr 1fr', gap: 0 }}>
                  <div style={{ minHeight: 260, background: 'var(--surface-2)' }}>
                    <img src={a.image} alt={a.name} style={{ width: '100%', height: '100%', objectFit: 'cover' }} loading="lazy" />
                  </div>
                  <div className="pad" style={{ padding: 28 }}>
                    <div className="row between">
                      <span className="eyebrow">{L(a.family)}</span>
                      <span className="tag">{a.seats} {t('fleet.seats').toLowerCase()}</span>
                    </div>
                    <h2 className="h3" style={{ marginTop: 8, fontSize: 28 }}>{a.name}</h2>
                    <p className="muted" style={{ marginTop: 8, fontSize: 14.5 }}>{L(a.blurb)}</p>

                    <div className="divider" style={{ margin: '18px 0' }} />

                    <div className="grid g2" style={{ gap: 10 }}>
                      {a.specs.map((s) => (
                        <div key={L(s.label)} className="row between">
                          <span className="tiny muted">{L(s.label)}</span>
                          <span style={{ fontSize: 13.5, fontWeight: 700 }}>{L(s.value)}</span>
                        </div>
                      ))}
                    </div>

                    <div style={{ marginTop: 16 }}>
                      <div className="tiny muted" style={{ marginBottom: 6 }}>{t('fleet.cabins')}</div>
                      <div className="stack" style={{ gap: 4 }}>
                        {a.layout.map((l, j) => (
                          <span key={j} className="tiny">{L(l)}</span>
                        ))}
                      </div>
                    </div>

                    <div style={{ marginTop: 16 }}>
                      <div className="tiny muted" style={{ marginBottom: 6 }}>{t('fleet.usedOn')}</div>
                      <div className="row wrap" style={{ gap: 6 }}>
                        {a.routes.map((r) => (
                          <span key={r} className="tag">{r}</span>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>

        <div className="card pad" style={{ marginTop: 30, display: 'flex', justifyContent: 'space-between', gap: 16, flexWrap: 'wrap', alignItems: 'center' }}>
          <p className="tiny muted" style={{ maxWidth: 620 }}>{t('foot.fictional')}</p>
          <Link to="/onboard" className="btn btn-primary">{t('onb.title')}</Link>
        </div>
      </div>
    </div>
  )
}
