import { useMemo, useState } from 'react'
import { Link, useNavigate, useSearchParams } from 'react-router-dom'
import SearchPanel, { parseQuery, searchToQuery } from '../components/SearchPanel'
import { airportByCode } from '../data/airports'
import { useI18n } from '../i18n'
import { Cabin, Flight, fareFor, fmtDuration, money, schedule, taxesFor } from '../lib/engine'

const WINDOWS: Record<string, [number, number]> = { any: [0, 24], morning: [6, 12], afternoon: [12, 18], evening: [18, 24] }

export default function Search() {
  const [params] = useSearchParams()
  const nav = useNavigate()
  const { t, L, lang } = useI18n()
  const q = parseQuery(params)
  const [editing, setEditing] = useState(false)
  const [sort, setSort] = useState<'cheapest' | 'fastest' | 'earliest'>('cheapest')
  const [nonstop, setNonstop] = useState(false)
  const [window_, setWindow] = useState('any')
  const [maxPrice, setMaxPrice] = useState(0)

  const from = airportByCode(q.from)
  const to = airportByCode(q.to)
  const flights = useMemo(() => (from && to ? schedule(q.from, q.to, q.date) : []), [q.from, q.to, q.date])

  const cheapest = useMemo(() => (flights.length ? Math.min(...flights.map((f) => f.fares[0].price)) : 0), [flights])
  const ceiling = Math.max(maxPrice, cheapest + 400)

  const list = useMemo(() => {
    let out = flights.filter((f) => {
      const h = parseInt(f.depart.split('T')[1].slice(0, 2), 10)
      const [a, b] = WINDOWS[window_]
      if (h < a || h >= b) return false
      if (nonstop && f.stops > 0) return false
      if (maxPrice && f.fares[0].price > maxPrice) return false
      return true
    })
    out = [...out].sort((a, b) => {
      if (sort === 'cheapest') return a.fares[0].price - b.fares[0].price
      if (sort === 'fastest') return a.duration - b.duration
      return a.depart.localeCompare(b.depart)
    })
    return out
  }, [flights, sort, nonstop, window_, maxPrice])

  const go = (f: Flight, family: string) => {
    const p = new URLSearchParams({
      from: q.from,
      to: q.to,
      date: q.date,
      flight: f.id,
      cabin: q.cabin,
      family,
      pax: `${q.adults}-${q.children}-${q.infants}`,
    })
    nav(`/booking?${p.toString()}`)
  }

  const dateLabel = new Date(q.date + 'T12:00:00').toLocaleDateString(lang === 'ar' ? 'ar-EG' : 'en-GB', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
  })

  return (
    <div className="page">
      <div className="hero-page" style={{ paddingTop: 108, paddingBottom: 28 }}>
        <div className="container">
          <div className="crumbs">
            <Link to="/">{t('brand.name')}</Link> <span>/</span> <span>{t('nav.book')}</span>
          </div>
          <div className="row between wrap" style={{ alignItems: 'flex-end' }}>
            <div>
              <h1 className="h2" style={{ fontSize: 'clamp(28px,3.6vw,42px)' }}>
                {from ? L(from.city) : q.from} <span className="muted" style={{ fontSize: '0.7em' }}>→</span> {to ? L(to.city) : q.to}
              </h1>
              <div className="row wrap muted" style={{ gap: 14, marginTop: 8, fontSize: 14 }}>
                <span>{dateLabel}</span>
                <span>·</span>
                <span>
                  {q.adults + q.children + q.infants}{' '}
                  {q.adults + q.children + q.infants === 1 ? t('c.passenger') : t('c.passengers')}
                </span>
                <span>·</span>
                <span>{t(`c.${q.cabin}`)}</span>
              </div>
            </div>
            <button className="btn btn-ghost btn-sm" onClick={() => setEditing((v) => !v)}>
              {t('search.modify')}
            </button>
          </div>
          {editing && (
            <div style={{ marginTop: 20 }}>
              <SearchPanel initial={q} compact />
            </div>
          )}
        </div>
      </div>

      <div className="container" style={{ paddingTop: 28, paddingBottom: 80 }}>
        <div className="results">
          <aside className="card pad filter-card" aria-label={t('c.filters')}>
            <div className="row between">
              <strong style={{ fontSize: 14 }}>{t('c.filters')}</strong>
              <button
                className="btn btn-sm btn-ghost"
                onClick={() => {
                  setNonstop(false)
                  setWindow('any')
                  setMaxPrice(0)
                  setSort('cheapest')
                }}
              >
                {t('c.reset')}
              </button>
            </div>

            <div className="divider" style={{ margin: '18px 0' }} />

            <label className="lbl" htmlFor="sort">
              {t('c.sortBy')}
            </label>
            <select id="sort" className="inp" value={sort} onChange={(e) => setSort(e.target.value as any)}>
              <option value="cheapest">{t('c.cheapest')}</option>
              <option value="fastest">{t('c.fastest')}</option>
              <option value="earliest">{t('c.earliest')}</option>
            </select>

            <div style={{ marginTop: 20 }}>
              <label className="lbl">{t('search.filters.departWindow')}</label>
              <div className="stack" style={{ gap: 8 }}>
                {['any', 'morning', 'afternoon', 'evening'].map((w) => (
                  <label key={w} className="check">
                    <input type="radio" name="win" checked={window_ === w} onChange={() => setWindow(w)} />
                    {t(`search.filters.${w}`)}
                  </label>
                ))}
              </div>
            </div>

            <div style={{ marginTop: 20 }}>
              <label className="check">
                <input type="checkbox" checked={nonstop} onChange={(e) => setNonstop(e.target.checked)} />
                {t('search.filters.directOnly')}
              </label>
            </div>

            <div style={{ marginTop: 20 }}>
              <label className="lbl" htmlFor="maxp">
                {t('search.filters.price')} · {money(maxPrice || ceiling)}
              </label>
              <input
                id="maxp"
                type="range"
                min={cheapest}
                max={cheapest + 400}
                step={5}
                value={maxPrice || cheapest + 400}
                onChange={(e) => setMaxPrice(parseInt(e.target.value, 10))}
                style={{ width: '100%', accentColor: 'var(--blue)' }}
              />
            </div>
          </aside>

          <div className="stack" style={{ gap: 16 }}>
            <div className="row between wrap">
              <strong style={{ fontSize: 14 }}>
                {list.length} {t('c.results')}
              </strong>
              <span className="tiny muted">{t('home.marquee2')}</span>
            </div>

            {list.length === 0 && (
              <div className="card pad" style={{ textAlign: 'center', padding: 48 }}>
                <p className="muted">{t('search.noFlights')}</p>
                <button className="btn btn-ghost" style={{ marginTop: 12 }} onClick={() => { setNonstop(false); setWindow('any'); setMaxPrice(0) }}>
                  {t('c.reset')}
                </button>
              </div>
            )}

            {list.map((f) => {
              const fLight = fareFor(f, q.cabin as Cabin, 'light')
              const options: { family: 'light' | 'classic' | 'flex'; label: string; desc: string }[] = [
                { family: 'light', label: t('search.light'), desc: t('search.light.d') },
                { family: 'classic', label: t('search.classic'), desc: t('search.classic.d') },
                { family: 'flex', label: t('search.flex'), desc: t('search.flex.d') },
              ]
              return (
                <article key={f.id} className="card flight-card">
                  <div className="flight-main">
                    <div className="flight-times">
                      <div>
                        <div className="flight-time">{f.depart.split('T')[1]}</div>
                        <div className="flight-code">{f.from}</div>
                      </div>
                      <div className="flight-path">
                        <div className="dur">{fmtDuration(f.duration)}</div>
                        <div className="line" />
                        <div className="stops">
                          {f.stops === 0 ? t('c.direct') : `${t('c.stops')}${f.via ? ` · ${t('c.via')} ${f.via}` : ''}`}
                        </div>
                      </div>
                      <div>
                        <div className="flight-time">{f.arrive.split('T')[1]}</div>
                        <div className="flight-code">{f.to}</div>
                      </div>
                    </div>
                    <div className="row between" style={{ gap: 12 }}>
                      <div>
                        <div className="tag">{f.number}</div>
                        <div className="tiny muted" style={{ marginTop: 6 }}>
                          {f.aircraft}
                        </div>
                      </div>
                      <div style={{ textAlign: 'end' }}>
                        <div className="tiny muted">{t('c.fromPrice')}</div>
                        <div style={{ fontSize: 22, fontWeight: 800, letterSpacing: '-0.02em' }}>{money(fLight.price)}</div>
                        <div className="tiny muted">
                          {f.seatsLeft} {t('search.seatsLeft')}
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="fare-strip">
                    {options.map((o) => {
                      const fare = fareFor(f, q.cabin as Cabin, o.family)
                      return (
                        <button key={o.family} className="fare-opt" onClick={() => go(f, o.family)} aria-label={`${o.label} ${money(fare.price)}`}>
                          <span className="pick" aria-hidden="true" />
                          <div className="fn">{o.label}</div>
                          <div className="fp">
                            {money(fare.price + taxesFor(fare.price))}
                            <span className="tiny muted" style={{ fontWeight: 600 }}> {t('c.perPerson')}</span>
                          </div>
                          <div className="fd">{o.desc}</div>
                          <div className="fd" style={{ marginTop: 6, color: 'var(--good)' }}>
                            +{fare.miles.toLocaleString('en-US')} mi
                          </div>
                        </button>
                      )
                    })}
                  </div>
                </article>
              )
            })}

            <div className="card pad tiny muted" style={{ marginTop: 8 }}>
              {t('foot.fictional')}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
