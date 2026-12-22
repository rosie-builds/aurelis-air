import { Link, useParams } from 'react-router-dom'
import { COUNTRIES, DESTINATIONS, countryBySlug, destinationsByCountry } from '../data/destinations'
import { airportByCode } from '../data/airports'
import { useI18n } from '../i18n'
import { Reveal } from '../components/Reveal'
import { distanceKm, durationMinutes, fmtDuration, todayISO, addDays } from '../lib/engine'

export default function DestinationCountry() {
  const { slug = '' } = useParams()
  const { t, L } = useI18n()
  const country = countryBySlug(slug)
  const cities = destinationsByCountry(slug)

  if (!country || cities.length === 0) {
    return (
      <div className="page">
        <div className="container" style={{ padding: '140px 0', textAlign: 'center' }}>
          <h1 className="h2">{t('nf.title')}</h1>
          <Link to="/destinations" className="btn btn-primary" style={{ marginTop: 20 }}>{t('dest.backToAll')}</Link>
        </div>
      </div>
    )
  }

  const lead = cities[0]
  const cai = airportByCode('CAI')!
  const lis = airportByCode('LIS')!
  const others = DESTINATIONS.filter((d) => d.countrySlug !== slug).slice(0, 3)

  return (
    <div className="page">
      <div className="hero-page with-img" style={{ paddingTop: 150 }}>
        <div className="hero-media">
          <img src={lead.image} alt="" aria-hidden="true" />
        </div>
        <div className="hero-scrim" />
        <div className="container">
          <div className="crumbs">
            <Link to="/destinations">{t('nav.destinations')}</Link> <span>/</span> <span>{L(country.name)}</span>
          </div>
          <h1 className="h2" style={{ color: '#f7f6f2', fontSize: 'clamp(38px,6vw,68px)' }}>{L(country.name)}</h1>
          <p className="lede" style={{ color: 'rgba(247,246,242,0.84)', marginTop: 14 }}>{L(country.intro)}</p>
        </div>
      </div>

      <div className="container" style={{ padding: '40px 0 90px' }}>
        <div className="section-head">
          <h2 className="h2" style={{ fontSize: 30 }}>
            {t('dest.byCountry')} {L(country.name)}
          </h2>
          <span className="tag">{cities.length} {t('dest.flightsFrom').toLowerCase()}</span>
        </div>

        <div className="grid g2">
          {cities.map((d) => {
            const ap = airportByCode(d.airport)!
            const kmCai = distanceKm(cai, ap)
            const kmLis = distanceKm(lis, ap)
            const nearest = kmCai <= kmLis ? { hub: 'CAI', km: kmCai } : { hub: 'LIS', km: kmLis }
            const direct = nearest.km < 9000
            return (
              <Reveal key={d.slug}>
                <div className="card hover" style={{ overflow: 'hidden' }}>
                  <div style={{ aspectRatio: '16/9', overflow: 'hidden' }}>
                    <img src={d.image} alt={L(d.tagline)} loading="lazy" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                  </div>
                  <div className="pad" style={{ padding: 24 }}>
                    <div className="row between">
                      <div>
                        <div className="eyebrow">{ap.code} · {L(ap.city)}</div>
                        <h3 className="h3" style={{ marginTop: 6 }}>{L(ap.city)}</h3>
                      </div>
                      <span className="tag blue">{direct ? t('dest.nonstop') : t('dest.oneStop')}</span>
                    </div>
                    <p className="muted" style={{ marginTop: 10, fontSize: 14.5 }}>{L(d.blurb)}</p>

                    <div className="row wrap" style={{ gap: 6, marginTop: 14 }}>
                      {d.highlights.map((h, i) => (
                        <span key={i} className="tag">{L(h)}</span>
                      ))}
                    </div>

                    <div className="divider" style={{ margin: '18px 0' }} />

                    <div className="row between wrap" style={{ gap: 12 }}>
                      <div className="tiny muted">
                        {t('dest.flightsFrom')} {nearest.hub} · {fmtDuration(durationMinutes(nearest.km))} · {Math.round(nearest.km).toLocaleString('en-US')} km
                      </div>
                      <Link
                        to={`/search?from=${nearest.hub}&to=${ap.code}&date=${addDays(todayISO(), 14)}&pax=1-0-0&cabin=economy&type=oneway`}
                        className="btn btn-primary btn-sm"
                      >
                        {t('dest.bookThis')} {L(ap.city)}
                      </Link>
                    </div>
                  </div>
                </div>
              </Reveal>
            )
          })}
        </div>

        <div className="section-head" style={{ marginTop: 64 }}>
          <h2 className="h2" style={{ fontSize: 30 }}>{t('dest.otherCities')}</h2>
          <Link to="/destinations" className="link-arrow">
            {t('dest.backToAll')} <span className="a">→</span>
          </Link>
        </div>
        <div className="grid g3">
          {others.map((d) => (
            <Link key={d.slug} to={`/destinations/${d.countrySlug}`} className="dest-card sm" style={{ display: 'block' }}>
              <img src={d.image} alt={L(d.tagline)} loading="lazy" />
              <div className="dc-body">
                <div className="dc-meta">{L(d.tagline)}</div>
                <h3 style={{ fontSize: 22 }}>{L(airportByCode(d.airport)!.city)}</h3>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  )
}
