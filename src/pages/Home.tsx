import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import SearchPanel from '../components/SearchPanel'
import MapCanvas from '../components/MapCanvas'
import { Reveal, Stagger, StaggerItem } from '../components/Reveal'
import { DESTINATIONS } from '../data/destinations'
import { airportByCode } from '../data/airports'
import { TIERS } from '../lib/engine'
import { useI18n } from '../i18n'

const MARQUEE = ['home.marquee1', 'home.marquee2', 'home.marquee3', 'home.marquee4', 'home.marquee5']

export default function Home() {
  const { t, L } = useI18n()
  const featured = ['lisbon', 'tokyo', 'marrakech', 'zanzibar', 'new-york', 'istanbul'].map(
    (s) => DESTINATIONS.find((d) => d.slug === s)!
  )

  return (
    <div>
      <section className="hero">
        <div className="hero-media">
          <img src="/img/hero-sky.webp" alt="" aria-hidden="true" />
        </div>
        <div className="hero-scrim" />
        <div className="container hero-inner">
          <Stagger>
            <StaggerItem>
              <span className="hero-tag">
                <i />
                {t('home.tag')}
              </span>
            </StaggerItem>
            <StaggerItem>
              <h1 className="hero-title">
                {t('home.title1')}
                <em>{t('home.title2')}</em>
                {t('home.title3')}
              </h1>
            </StaggerItem>
            <StaggerItem>
              <p className="hero-sub">{t('home.sub')}</p>
            </StaggerItem>
            <StaggerItem>
              <div className="hero-cta">
                <a className="btn btn-lg" href="#search" style={{ background: '#f7f6f2', color: '#0b1526' }}>
                  {t('home.cta1')}
                </a>
                <Link className="btn btn-lg btn-ghost" to="/route-map">
                  {t('home.cta2')}
                </Link>
              </div>
            </StaggerItem>
          </Stagger>

          <motion.div
            id="search"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.55, duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
            style={{ scrollMarginTop: 90 }}
          >
            <SearchPanel />
          </motion.div>
        </div>
      </section>

      <div className="marquee" aria-hidden="true">
        <div className="marquee-track">
          {[...MARQUEE, ...MARQUEE].map((k, i) => (
            <span className="marquee-item" key={i}>
              <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M2 12h20M12 2l4 10-4 10-4-10z" />
              </svg>
              {t(k)}
            </span>
          ))}
        </div>
      </div>

      <section className="section">
        <div className="container">
          <div className="section-head">
            <div>
              <div className="eyebrow">{t('home.promise.eyebrow')}</div>
              <h2 className="h2" style={{ marginTop: 12 }}>
                {t('home.promise.title')}
              </h2>
            </div>
            <p className="lede" style={{ maxWidth: 460 }}>
              {t('home.promise.body')}
            </p>
          </div>

          <div className="grid g3">
            {[
              { n: '01', t: 'home.p1.t', d: 'home.p1.d', to: '/search' },
              { n: '02', t: 'home.p2.t', d: 'home.p2.d', to: '/search' },
              { n: '03', t: 'home.p3.t', d: 'home.p3.d', to: '/manage' },
            ].map((c, i) => (
              <Reveal key={c.n} delay={i * 0.08}>
                <Link to={c.to} className="card pad hover" style={{ display: 'block', height: '100%' }}>
                  <div className="row between">
                    <span className="tag">{c.n}</span>
                    <span aria-hidden="true" style={{ color: 'var(--muted-2)' }}>
                      ↗
                    </span>
                  </div>
                  <h3 className="h3" style={{ marginTop: 18 }}>
                    {t(c.t)}
                  </h3>
                  <p className="muted" style={{ marginTop: 8, fontSize: 14.5 }}>
                    {t(c.d)}
                  </p>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section alt">
        <div className="container">
          <div className="section-head">
            <div>
              <div className="eyebrow">{t('home.dest.eyebrow')}</div>
              <h2 className="h2" style={{ marginTop: 12 }}>
                {t('home.dest.title')}
              </h2>
            </div>
            <Link to="/destinations" className="link-arrow">
              {t('c.seeAll')} <span className="a">→</span>
            </Link>
          </div>

          <div className="grid g3">
            {featured.map((d, i) => (
              <Reveal key={d.slug} delay={i * 0.06}>
                <Link to={`/destinations/${d.countrySlug}`} className="dest-card" style={{ display: 'block', height: '100%' }}>
                  <img src={d.image} alt={L(d.tagline)} loading="lazy" />
                  <div className="dc-body">
                    <div className="dc-meta">{L(d.tagline)}</div>
                    <h3>{L(airportByCode(d.airport)!.city)}</h3>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="grid" style={{ gridTemplateColumns: '1.35fr 1fr', alignItems: 'center', gap: 40 }}>
            <Reveal>
              <MapCanvas height={430} />
            </Reveal>
            <Reveal delay={0.1}>
              <div className="eyebrow">{t('home.map.eyebrow')}</div>
              <h2 className="h2" style={{ marginTop: 12 }}>
                {t('home.map.title')}
              </h2>
              <p className="lede" style={{ marginTop: 14 }}>
                {t('home.map.body')}
              </p>
              <div className="row wrap" style={{ gap: 10, marginTop: 22 }}>
                <span className="tag gold">CAI · Cairo</span>
                <span className="tag gold">LIS · Lisbon</span>
                <span className="tag">36 airports</span>
                <span className="tag">4 continents</span>
              </div>
              <Link to="/route-map" className="btn btn-primary" style={{ marginTop: 24 }}>
                {t('nav.map')}
              </Link>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="section alt">
        <div className="container">
          <div className="section-head">
            <div>
              <div className="eyebrow">{t('home.cabin.eyebrow')}</div>
              <h2 className="h2" style={{ marginTop: 12 }}>
                {t('home.cabin.title')}
              </h2>
            </div>
            <Link to="/onboard" className="link-arrow">
              {t('c.learnMore')} <span className="a">→</span>
            </Link>
          </div>

          <div className="grid g3">
            {[
              { k: 'business', img: '/img/cabin-business.webp' },
              { k: 'premium', img: '/img/cabin-premium.webp' },
              { k: 'economy', img: '/img/cabin-economy.webp' },
            ].map((c, i) => (
              <Reveal key={c.k} delay={i * 0.08}>
                <Link to="/onboard" className="card hover" style={{ display: 'block', overflow: 'hidden' }}>
                  <div style={{ aspectRatio: '4 / 3', overflow: 'hidden' }}>
                    <img src={c.img} alt={t(`home.cabin.${c.k}`)} loading="lazy" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                  </div>
                  <div className="pad" style={{ padding: 22 }}>
                    <h3 className="h3">{t(`home.cabin.${c.k}`)}</h3>
                    <p className="muted" style={{ marginTop: 6, fontSize: 14 }}>
                      {t(`home.cabin.${c.k}.d`)}
                    </p>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="grid" style={{ gridTemplateColumns: '1fr 1.15fr', gap: 44, alignItems: 'center' }}>
            <Reveal>
              <div style={{ borderRadius: 'var(--r-lg)', overflow: 'hidden', boxShadow: 'var(--shadow)' }}>
                <img src="/img/loyalty-card.webp" alt={t('loy.title')} style={{ width: '100%' }} loading="lazy" />
              </div>
            </Reveal>
            <Reveal delay={0.1}>
              <div className="eyebrow">{t('home.loyalty.eyebrow')}</div>
              <h2 className="h2" style={{ marginTop: 12 }}>
                {t('home.loyalty.title')}
              </h2>
              <p className="lede" style={{ marginTop: 14 }}>
                {t('home.loyalty.body')}
              </p>
              <div className="row wrap" style={{ gap: 8, marginTop: 22 }}>
                {TIERS.map((tier) => (
                  <span key={tier.id} className="tag">
                    {L(tier.name)}
                  </span>
                ))}
              </div>
              <Link to="/loyalty" className="btn btn-primary" style={{ marginTop: 24 }}>
                {t('loy.title')}
              </Link>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="section alt">
        <div className="container">
          <div className="grid g2">
            <Reveal>
              <div className="card pad" style={{ height: '100%', display: 'flex', flexDirection: 'column', gap: 10 }}>
                <div className="eyebrow">{t('home.bags.eyebrow')}</div>
                <h3 className="h3">{t('home.bags.title')}</h3>
                <p className="muted" style={{ fontSize: 14.5 }}>
                  {t('home.bags.body')}
                </p>
                <div style={{ marginTop: 'auto', paddingTop: 12 }}>
                  <Link to="/baggage" className="btn btn-ghost">
                    {t('bag.calcTitle')}
                  </Link>
                </div>
              </div>
            </Reveal>
            <Reveal delay={0.08}>
              <div className="card pad" style={{ height: '100%', display: 'flex', flexDirection: 'column', gap: 10 }}>
                <div className="eyebrow">{t('home.status.eyebrow')}</div>
                <h3 className="h3">{t('home.status.title')}</h3>
                <p className="muted" style={{ fontSize: 14.5 }}>
                  {t('home.status.body')}
                </p>
                <div style={{ marginTop: 'auto', paddingTop: 12 }}>
                  <Link to="/status" className="btn btn-ghost">
                    {t('st.check')}
                  </Link>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>
    </div>
  )
}
