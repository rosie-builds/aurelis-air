import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { AIRPORTS, airportByCode } from '../data/airports'
import { BAGGAGE } from '../data/content'
import { useI18n } from '../i18n'
import {
  Cabin,
  FAMILY_META,
  Family,
  bagPrice,
  baseFare,
  distanceKm,
  durationMinutes,
  fmtDuration,
  money,
  seatPrice,
  taxesFor,
} from '../lib/engine'

export default function Baggage() {
  const { t, L } = useI18n()
  const [from, setFrom] = useState('CAI')
  const [to, setTo] = useState('LHR')
  const [cabin, setCabin] = useState<Cabin>('economy')
  const [family, setFamily] = useState<Family>('classic')
  const [bags, setBags] = useState(1)
  const [legroom, setLegroom] = useState(0)

  const calc = useMemo(() => {
    const a = airportByCode(from)
    const b = airportByCode(to)
    if (!a || !b || from === to) return null
    const km = distanceKm(a, b)
    const fareMult = family === 'light' ? 1 : family === 'classic' ? 1.17 : 1.42
    const fare = Math.round((baseFare(km, cabin, 0.5) * fareMult) / 5) * 5
    const taxes = taxesFor(fare)
    const included = FAMILY_META[family].checked + (cabin === 'business' ? 1 : 0)
    const extra = Math.max(0, bags - included)
    const bagTotal = extra ? bagPrice(km, 1) + (extra > 1 ? bagPrice(km, 2) : 0) : 0
    const seatTotal = legroom * seatPrice('legroom')
    return { km, dur: durationMinutes(km), fare, taxes, included, extra, bagTotal, seatTotal, total: fare + taxes + bagTotal + seatTotal }
  }, [from, to, cabin, family, bags, legroom])

  return (
    <div className="page">
      <div className="hero-page">
        <div className="container">
          <div className="crumbs">
            <Link to="/">{t('brand.name')}</Link> <span>/</span> <span>{t('bag.title')}</span>
          </div>
          <h1 className="h2">{t('bag.title')}</h1>
          <p className="lede" style={{ marginTop: 10 }}>{t('bag.sub')}</p>
        </div>
      </div>

      <div className="container" style={{ padding: '34px 0 90px' }}>
        <div className="grid g2" style={{ alignItems: 'start' }}>
          <div className="card pad">
            <h2 className="h3">{t('bag.cabinTitle')}</h2>
            <div className="table-wrap" style={{ marginTop: 14 }}>
              <table className="table">
                <thead>
                  <tr>
                    <th>{t('c.name')}</th>
                    <th>{t('bag.dimensions')}</th>
                  </tr>
                </thead>
                <tbody>
                  {BAGGAGE.cabin.map((c, i) => (
                    <tr key={i}>
                      <td>{L(c.item)}</td>
                      <td className="muted">{L(c.size)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="tiny muted" style={{ marginTop: 12 }}>{t('bag.cabinRule')}</p>
          </div>

          <div className="card pad">
            <h2 className="h3">{t('bag.checkedTitle')}</h2>
            <div className="table-wrap" style={{ marginTop: 14 }}>
              <table className="table">
                <thead>
                  <tr>
                    <th>{t('search.fareFamily')}</th>
                    <th>{t('c.included')}</th>
                    <th>{t('bag.weight')}</th>
                  </tr>
                </thead>
                <tbody>
                  {BAGGAGE.checked.map((c) => (
                    <tr key={c.family}>
                      <td><strong>{t(`search.${c.family}`)}</strong></td>
                      <td>{L(c.allowance)}</td>
                      <td className="muted">{L(c.weight)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="tiny muted" style={{ marginTop: 12 }}>
              {t('bag.overweight')} · {t('bag.oversize')}
            </p>
          </div>
        </div>

        <div className="card pad" style={{ marginTop: 24 }}>
          <div className="section-head" style={{ marginBottom: 20 }}>
            <div>
              <h2 className="h3">{t('bag.calcTitle')}</h2>
              <p className="tiny muted" style={{ marginTop: 6 }}>{t('bag.calcSub')}</p>
            </div>
          </div>

          <div className="grid" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: 14 }}>
            <div>
              <label className="lbl" htmlFor="cf">{t('c.from')}</label>
              <select id="cf" className="inp" value={from} onChange={(e) => setFrom(e.target.value)}>
                {AIRPORTS.map((a) => (
                  <option key={a.code} value={a.code}>{L(a.city)} ({a.code})</option>
                ))}
              </select>
            </div>
            <div>
              <label className="lbl" htmlFor="ct">{t('c.to')}</label>
              <select id="ct" className="inp" value={to} onChange={(e) => setTo(e.target.value)}>
                {AIRPORTS.map((a) => (
                  <option key={a.code} value={a.code}>{L(a.city)} ({a.code})</option>
                ))}
              </select>
            </div>
            <div>
              <label className="lbl" htmlFor="cc">{t('c.cabin')}</label>
              <select id="cc" className="inp" value={cabin} onChange={(e) => setCabin(e.target.value as Cabin)}>
                <option value="economy">{t('c.economy')}</option>
                <option value="premium">{t('c.premium')}</option>
                <option value="business">{t('c.business')}</option>
              </select>
            </div>
            <div>
              <label className="lbl" htmlFor="cfam">{t('search.fareFamily')}</label>
              <select id="cfam" className="inp" value={family} onChange={(e) => setFamily(e.target.value as Family)}>
                <option value="light">{t('search.light')}</option>
                <option value="classic">{t('search.classic')}</option>
                <option value="flex">{t('search.flex')}</option>
              </select>
            </div>
            <div>
              <label className="lbl" htmlFor="cbags">{t('bag.extraBags')}</label>
              <input id="cbags" className="inp" type="number" min={0} max={4} value={bags} onChange={(e) => setBags(Math.max(0, Math.min(4, parseInt(e.target.value || '0', 10))))} />
            </div>
            <div>
              <label className="lbl" htmlFor="cseats">{t('bag.legroomSeats')}</label>
              <input id="cseats" className="inp" type="number" min={0} max={6} value={legroom} onChange={(e) => setLegroom(Math.max(0, Math.min(6, parseInt(e.target.value || '0', 10))))} />
            </div>
          </div>

          {calc && (
            <div className="grid g2" style={{ marginTop: 24, alignItems: 'start' }}>
              <div className="tiny muted">
                {from} → {to} · {Math.round(calc.km).toLocaleString('en-US')} km · {fmtDuration(calc.dur)} · {t(`c.${cabin}`)}
              </div>
              <div>
                <div className="sum-row"><span>{t('c.fare')}</span><span>{money(calc.fare)}</span></div>
                <div className="sum-row"><span>{t('c.taxes')}</span><span>{money(calc.taxes)}</span></div>
                <div className="sum-row">
                  <span>{t('bag.extraBags')} ({calc.included} {t('c.included')})</span>
                  <span>{calc.bagTotal ? money(calc.bagTotal) : t('c.free')}</span>
                </div>
                <div className="sum-row"><span>{t('bag.legroomSeats')}</span><span>{calc.seatTotal ? money(calc.seatTotal) : t('c.free')}</span></div>
                <div className="sum-row total"><span>{t('bag.estimate')}</span><span>{money(calc.total)}</span></div>
                <Link
                  to={`/search?from=${from}&to=${to}&date=${new Date(Date.now() + 14 * 864e5).toISOString().slice(0, 10)}&pax=1-0-0&cabin=${cabin}&type=oneway`}
                  className="btn btn-primary"
                  style={{ marginTop: 14 }}
                >
                  {t('c.search')}
                </Link>
              </div>
            </div>
          )}
        </div>

        <div className="grid g2" style={{ marginTop: 24 }}>
          <div className="card pad">
            <h2 className="h3">{t('bag.special')}</h2>
            <ul className="stack" style={{ gap: 10, marginTop: 14, paddingInlineStart: 18 }}>
              {BAGGAGE.special.map((s, i) => (
                <li key={i} className="muted" style={{ fontSize: 14 }}>{L(s)}</li>
              ))}
            </ul>
          </div>
          <div className="card pad">
            <h2 className="h3">{t('bag.restricted')}</h2>
            <ul className="stack" style={{ gap: 10, marginTop: 14, paddingInlineStart: 18 }}>
              {BAGGAGE.restricted.map((s, i) => (
                <li key={i} className="muted" style={{ fontSize: 14 }}>{L(s)}</li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </div>
  )
}
