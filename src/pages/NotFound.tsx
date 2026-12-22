import { Link } from 'react-router-dom'
import { useI18n } from '../i18n'

export default function NotFound() {
  const { t } = useI18n()
  return (
    <div className="page">
      <div className="container" style={{ padding: '140px 0 120px', textAlign: 'center' }}>
        <div className="eyebrow">404</div>
        <h1 className="h2" style={{ marginTop: 12 }}>{t('nf.title')}</h1>
        <p className="lede" style={{ margin: '12px auto 0' }}>{t('nf.body')}</p>
        <div className="row" style={{ justifyContent: 'center', gap: 10, marginTop: 24 }}>
          <Link to="/" className="btn btn-primary">{t('nf.home')}</Link>
          <Link to="/route-map" className="btn btn-ghost">{t('nav.map')}</Link>
        </div>
      </div>
    </div>
  )
}
