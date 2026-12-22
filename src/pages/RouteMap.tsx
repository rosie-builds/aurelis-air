import { useState } from 'react'
import { Link } from 'react-router-dom'
import MapCanvas, { ROUTES } from '../components/MapCanvas'
import { AIRPORTS, airportByCode } from '../data/airports'
import { useI18n } from '../i18n'
import { addDays, durationMinutes, fmtDuration, todayISO } from '../lib/engine'

const REGIONS = ['all', 'Africa', 'Europe', 'Middle East', 'Asia', 'Americas', 'Oceania']

export default function RouteMap() {
  const { t, L } = useI18n()
  const [region, setRegion] = useState('all')

  const rows = ROUTES.filter((r) => region === 'all' || airportByCode(r.to)?.region === region).sort((a, b) => a.km - b.km)

  return (
    <div className="page">
      <div className="hero-page">
        <div className="container">
          <div className="crumbs">
            <Link to="/">{t('brand.name')}</Link> <span>/</span> <span>{t('nav.map')}</span>
          </div>
          <h1 className="h2">{t('map.title')}</h1>
          <p className="lede" style={{ marginTop: 10 }}>{t('map.sub')}</p>
        </div>
      </div>

      <div className="container" style={{ padding: '28px 0 90px' }}>
        <div className="row wrap" style={{ gap: 8, marginBottom: 20 }}>
          {REGIONS.map((r) => (
            <button key={r} className={`btn btn-sm ${region === r ? 'btn-primary' : 'btn-ghost'}`} onClick={() => setRegion(r)}>
              {r === 'all' ? t('map.all') : r}
            </button>
          ))}
        </div>

        <MapCanvas region={region} height={560} />

        <div className="section-head" style={{ marginTop: 48 }}>
          <h2 className="h2" style={{ fontSize: 28 }}>{t('map.routeList')}</h2>
          <span className="tag">{rows.length} {t('map.count')}</span>
        </div>

        <div className="table-wrap">
          <table className="table">
            <thead>
              <tr>
                <th>{t('map.routeFrom')}</th>
                <th>{t('map.routeTo')}</th>
                <th>{t('map.nonstopTime')}</th>
                <th>{t('c.duration')}</th>
                <th />
              </tr>
            </thead>
            <tbody>
              {rows.map((r) => {
                const a = airportByCode(r.from)!
                const b = airportByCode(r.to)!
                const dur = durationMinutes(r.km)
                return (
                  <tr key={`${r.from}-${r.to}`}>
                    <td>
                      <strong>{a.code}</strong> <span className="muted">{L(a.city)}</span>
                    </td>
                    <td>
                      <strong>{b.code}</strong> <span className="muted">{L(b.city)}</span>
                    </td>
                    <td>{fmtDuration(dur)}</td>
                    <td className="muted">{Math.round(r.km).toLocaleString('en-US')} km</td>
                    <td style={{ textAlign: 'end' }}>
                      <Link
                        to={`/search?from=${a.code}&to=${b.code}&date=${addDays(todayISO(), 10)}&pax=1-0-0&cabin=economy&type=oneway`}
                        className="btn btn-ghost btn-sm"
                      >
                        {t('map.book')}
                      </Link>
                    </td>
                  </tr>
                )
              })}
            </tbody>
          </table>
        </div>

        <p className="tiny muted" style={{ marginTop: 16 }}>
          {t('st.updates')}
        </p>
      </div>
    </div>
  )
}
