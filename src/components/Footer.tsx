import { Link } from 'react-router-dom'
import { useI18n } from '../i18n'

export default function Footer() {
  const { t } = useI18n()
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="foot-grid">
          <div>
            <div className="brand" style={{ color: '#f7f6f2', marginBottom: 14 }}>
              <svg className="mark" viewBox="0 0 64 64" aria-hidden="true">
                <rect width="64" height="64" rx="16" fill="rgba(247,246,242,0.12)" />
                <path d="M12 41c6-10 14-15 20-15s14 5 20 15" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
                <path d="M19 41h26" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
                <circle cx="32" cy="22" r="4" fill="currentColor" />
              </svg>
              <span>
                {t('brand.name')}
                <small>{t('brand.air')}</small>
              </span>
            </div>
            <p style={{ maxWidth: 260, fontSize: 13.5, opacity: 0.8 }}>{t('foot.tagline')}</p>
          </div>

          <div>
            <h4>{t('foot.fly')}</h4>
            <div className="foot-links">
              <Link to="/search">{t('foot.bookFlight')}</Link>
              <Link to="/manage">{t('foot.manage')}</Link>
              <Link to="/manage">{t('foot.checkin')}</Link>
              <Link to="/status">{t('foot.status')}</Link>
              <Link to="/baggage">{t('foot.baggage')}</Link>
            </div>
          </div>

          <div>
            <h4>{t('foot.experience')}</h4>
            <div className="foot-links">
              <Link to="/onboard">{t('foot.cabins')}</Link>
              <Link to="/fleet">{t('foot.fleet')}</Link>
              <Link to="/loyalty">{t('foot.loyalty')}</Link>
              <Link to="/route-map">{t('foot.map')}</Link>
              <Link to="/destinations">{t('nav.destinations')}</Link>
            </div>
          </div>

          <div>
            <h4>{t('foot.help')}</h4>
            <div className="foot-links">
              <Link to="/help">{t('foot.faq')}</Link>
              <Link to="/baggage">{t('bag.title')}</Link>
              <Link to="/status">{t('st.title')}</Link>
            </div>
          </div>

          <div>
            <h4>{t('foot.company')}</h4>
            <div className="foot-links">
              <Link to="/legal">{t('foot.about')}</Link>
              <Link to="/legal">{t('foot.legal')}</Link>
            </div>
          </div>
        </div>

        <div className="foot-bottom">
          <span className="fictional" style={{ maxWidth: 720 }}>{t('foot.fictional')}</span>
          <span className="fictional">{t('foot.rights')}</span>
        </div>
      </div>
    </footer>
  )
}
