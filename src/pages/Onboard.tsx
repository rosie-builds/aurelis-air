import { Link } from 'react-router-dom'
import { useI18n } from '../i18n'
import { Reveal } from '../components/Reveal'

export default function Onboard() {
  const { t } = useI18n()

  const cabins = [
    { k: 'business', img: '/img/cabin-business.webp' },
    { k: 'premium', img: '/img/cabin-premium.webp' },
    { k: 'economy', img: '/img/cabin-economy.webp' },
  ]

  const sections = [
    { t: 'onb.dining', d: 'onb.diningBody', img: '/img/onboard-dining.webp' },
    { t: 'onb.connectivity', d: 'onb.connectivityBody', img: '/img/onboard-lounge.webp' },
  ]

  return (
    <div className="page">
      <div className="hero-page with-img" style={{ paddingTop: 160, paddingBottom: 90 }}>
        <div className="hero-media">
          <img src="/img/cabin-business.webp" alt="" aria-hidden="true" />
        </div>
        <div className="hero-scrim" />
        <div className="container">
          <div className="crumbs">
            <Link to="/">{t('brand.name')}</Link> <span>/</span> <span>{t('nav.onboard')}</span>
          </div>
          <h1 className="h2" style={{ color: '#f7f6f2' }}>{t('onb.title')}</h1>
          <p className="lede" style={{ color: 'rgba(247,246,242,0.84)', marginTop: 12 }}>{t('onb.sub')}</p>
        </div>
      </div>

      <div className="container" style={{ padding: '48px 0 90px' }}>
        <div className="stack" style={{ gap: 40 }}>
          {cabins.map((c, i) => (
            <Reveal key={c.k}>
              <div
                className="grid"
                style={{
                  gridTemplateColumns: i % 2 === 0 ? '1.2fr 1fr' : '1fr 1.2fr',
                  gap: 34,
                  alignItems: 'center',
                }}
              >
                <div style={{ order: i % 2 === 0 ? 0 : 1, borderRadius: 'var(--r-lg)', overflow: 'hidden', boxShadow: 'var(--shadow)' }}>
                  <img src={c.img} alt={t(`home.cabin.${c.k}`)} style={{ width: '100%' }} loading="lazy" />
                </div>
                <div>
                  <div className="eyebrow">{t('nav.onboard')}</div>
                  <h2 className="h2" style={{ fontSize: 38, marginTop: 10 }}>{t(`home.cabin.${c.k}`)}</h2>
                  <p className="lede" style={{ marginTop: 12 }}>{t(`home.cabin.${c.k}.d`)}</p>
                  <div className="row wrap" style={{ gap: 8, marginTop: 18 }}>
                    <span className="tag">{c.k === 'business' ? '1-2-1' : c.k === 'premium' ? '2-3-2' : '3-3-3'}</span>
                    <span className="tag">{c.k === 'business' ? '34 suites' : c.k === 'premium' ? '24 seats' : '234 seats'}</span>
                    <span className="tag">{t('onb.connectivity')}</span>
                  </div>
                  <Link to="/fleet" className="link-arrow" style={{ marginTop: 20, display: 'inline-flex' }}>
                    {t('fleet.viewCabins')} <span className="a">→</span>
                  </Link>
                </div>
              </div>
            </Reveal>
          ))}
        </div>

        <div className="grid g2" style={{ marginTop: 64, gap: 24 }}>
          {sections.map((s) => (
            <Reveal key={s.t}>
              <div className="card" style={{ overflow: 'hidden', height: '100%' }}>
                <div style={{ aspectRatio: '16/10', overflow: 'hidden' }}>
                  <img src={s.img} alt={t(s.t)} style={{ width: '100%', height: '100%', objectFit: 'cover' }} loading="lazy" />
                </div>
                <div className="pad" style={{ padding: 24 }}>
                  <h3 className="h3">{t(s.t)}</h3>
                  <p className="muted" style={{ marginTop: 8, fontSize: 14.5 }}>{t(s.d)}</p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>

        <div className="grid g3" style={{ marginTop: 24 }}>
          {[
            { t: 'onb.entertainment', d: 'onb.entertainmentBody' },
            { t: 'onb.family', d: 'onb.familyBody' },
            { t: 'onb.access', d: 'onb.accessBody' },
          ].map((s) => (
            <Reveal key={s.t}>
              <div className="card pad" style={{ height: '100%' }}>
                <h3 className="h3" style={{ fontSize: 22 }}>{t(s.t)}</h3>
                <p className="muted" style={{ marginTop: 8, fontSize: 14 }}>{t(s.d)}</p>
              </div>
            </Reveal>
          ))}
        </div>

        <div className="card pad" style={{ marginTop: 44, display: 'flex', gap: 20, alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap' }}>
          <div>
            <h3 className="h3">{t('fleet.title')}</h3>
            <p className="muted tiny" style={{ marginTop: 4 }}>{t('fleet.sub')}</p>
          </div>
          <Link to="/fleet" className="btn btn-primary">{t('fleet.title')}</Link>
        </div>
      </div>
    </div>
  )
}
