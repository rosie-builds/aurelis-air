import { Link } from 'react-router-dom'
import { useI18n } from '../i18n'

export default function Legal() {
  const { t } = useI18n()
  const blocks = [
    { t: 'legal.demoTitle', d: 'legal.demoBody' },
    { t: 'legal.storageTitle', d: 'legal.storageBody' },
    { t: 'legal.imagesTitle', d: 'legal.imagesBody' },
    { t: 'legal.aboutTitle', d: 'legal.aboutBody' },
  ]
  return (
    <div className="page">
      <div className="hero-page">
        <div className="container">
          <div className="crumbs">
            <Link to="/">{t('brand.name')}</Link> <span>/</span> <span>{t('foot.legal')}</span>
          </div>
          <h1 className="h2">{t('legal.title')}</h1>
          <p className="lede" style={{ marginTop: 10 }}>{t('legal.sub')}</p>
        </div>
      </div>
      <div className="container" style={{ padding: '34px 0 90px', maxWidth: 820 }}>
        <div className="stack" style={{ gap: 18 }}>
          {blocks.map((b) => (
            <section key={b.t} className="card pad">
              <h2 className="h3">{t(b.t)}</h2>
              <p className="muted" style={{ marginTop: 8 }}>{t(b.d)}</p>
            </section>
          ))}
          <section className="card pad">
            <h2 className="h3">{t('foot.fictional')}</h2>
            <div className="row wrap" style={{ gap: 10, marginTop: 14 }}>
              <Link to="/" className="btn btn-ghost btn-sm">{t('nf.home')}</Link>
              <Link to="/help" className="btn btn-ghost btn-sm">{t('help.title')}</Link>
            </div>
          </section>
        </div>
      </div>
    </div>
  )
}
