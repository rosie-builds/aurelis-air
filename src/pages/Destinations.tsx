import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { DESTINATIONS, COUNTRIES } from '../data/destinations'
import { airportByCode } from '../data/airports'
import { useI18n } from '../i18n'
import { Reveal } from '../components/Reveal'
import { distanceKm, durationMinutes, fmtDuration } from '../lib/engine'

const REGIONS = ['all', 'Africa', 'Europe', 'Middle East', 'Asia', 'Americas']

export default function Destinations() {
  const { t, L } = useI18n()
  const [region, setRegion] = useState('all')

  const list = useMemo(
    () => DESTINATIONS.filter((d) => region === 'all' || airportByCode(d.airport)?.region === region),
    [region]
  )

  return (
    <div className="page">
      <div className="hero-page with-img">
        <div className="hero-media">
          <img src="/img/dest-lisbon.webp" alt="" aria-hidden="true" />
        </div>
        <div className="hero-scrim" />
        <div className="container">
          <div className="crumbs">
            <Link to="/">{t('brand.name')}</Link> <span>/</span> <span>{t('nav.destinations')}</span>
          </div>
          <h1 className="h2" style={{ color: '#f7f6f2' }}>{t('dest.title')}</h1>
          <p className="lede" style={{ color: 'rgba(247,246,242,0.82)', marginTop: 12 }}>{t('dest.sub')}</p>
        </div>
      </div>

      <div className="container" style={{ padding: '32px 0 90px' }}>
        <div className="row wrap" style={{ gap: 8, marginBottom: 26 }}>
          {REGIONS.map((r) => (
            <button
              key={r}
              className={`btn btn-sm ${region === r ? 'btn-primary' : 'btn-ghost'}`}
              onClick={() => setRegion(r)}
            >
              {r === 'all' ? t('map.all') : r}
            </button>
          ))}
        </div>

        <div className="grid g3">
          {list.map((d, i) => {
            const ap = airportByCode(d.airport)!
            const country = COUNTRIES.find((c) => c.slug === d.countrySlug)
            return (
              <Reveal key={d.slug} delay={(i % 3) * 0.05}>
                <Link to={`/destinations/${d.countrySlug}`} className="dest-card" style={{ display: 'block', height: '100%' }}>
                  <img src={d.image} alt={L(d.tagline)} loading="lazy" />
                  <div className="dc-body">
                    <div className="dc-meta">{country ? L(country.name) : ''} · {ap.code}</div>
                    <h3>{L(ap.city)}</h3>
                    <div className="tiny" style={{ opacity: 0.8, marginTop: 2 }}>{L(d.tagline)}</div>
                  </div>
                </Link>
              </Reveal>
            )
          })}
        </div>

        <div className="section-head" style={{ marginTop: 64 }}>
          <h2 className="h2" style={{ fontSize: 30 }}>{t('dest.countries')}</h2>
        </div>
        <div className="grid g4" style={{ gap: 12 }}>
          {COUNTRIES.map((c) => (
            <Link key={c.slug} to={`/destinations/${c.slug}`} className="card pad hover" style={{ padding: 18 }}>
              <div style={{ fontWeight: 800, fontSize: 15 }}>{L(c.name)}</div>
              <div className="tiny muted" style={{ marginTop: 2 }}>
                {DESTINATIONS.filter((d) => d.countrySlug === c.slug).length} {t('dest.byCountry').toLowerCase()}
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  )
}
