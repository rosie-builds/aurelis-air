import { useEffect, useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { useI18n } from '../i18n'
import { Booking, bagPrice, distanceKm, findBooking, fmtDuration, loadBookings, money, updateBooking } from '../lib/engine'
import { airportByCode } from '../data/airports'
import SeatPicker from '../components/SeatPicker'

export default function Manage() {
  const [params] = useSearchParams()
  const { t, L, lang } = useI18n()
  const [ref, setRef] = useState(params.get('ref') || '')
  const [last, setLast] = useState('')
  const [result, setResult] = useState<Booking | null>(null)
  const [error, setError] = useState('')
  const [local, setLocal] = useState<Booking[]>([])
  const [seatOpen, setSeatOpen] = useState<number | null>(null)

  const refresh = () => setLocal(loadBookings())

  useEffect(() => {
    refresh()
    const r = params.get('ref')
    if (r) {
      const b = findBooking(r)
      if (b) {
        setResult(b)
        setRef(b.ref)
      }
    }
  }, [params])

  const search = (e: React.FormEvent) => {
    e.preventDefault()
    const b = findBooking(ref, last || undefined)
    if (!b) {
      setError(t('manage.notFound'))
      setResult(null)
      return
    }
    setError('')
    setResult(b)
  }

  const open = (b: Booking) => {
    setResult(b)
    setRef(b.ref)
    setError('')
    window.scrollTo({ top: 260, behavior: 'smooth' })
  }

  const addBag = (b: Booking) => {
    const km = distanceKm(airportByCode(b.from)!, airportByCode(b.to)!)
    const price = bagPrice(km, Math.max(1, b.bags))
    updateBooking(b.ref, { bags: b.bags + 1, bagTotal: b.bagTotal + price, total: b.total + price })
    const next = findBooking(b.ref)!
    setResult(next)
    refresh()
  }

  const cancel = (b: Booking) => {
    const list = loadBookings().filter((x) => x.ref !== b.ref)
    localStorage.setItem('aurelis.bookings', JSON.stringify(list))
    setResult(null)
    refresh()
  }

  const dateLabel = (iso: string) =>
    new Date(iso).toLocaleDateString(lang === 'ar' ? 'ar-EG' : 'en-GB', { weekday: 'short', day: 'numeric', month: 'short' })

  return (
    <div className="page">
      <div className="hero-page">
        <div className="container">
          <div className="crumbs">
            <Link to="/">{t('brand.name')}</Link> <span>/</span> <span>{t('nav.manage')}</span>
          </div>
          <h1 className="h2">{t('manage.title')}</h1>
          <p className="lede" style={{ marginTop: 10 }}>{t('manage.sub')}</p>
        </div>
      </div>

      <div className="container" style={{ padding: '36px 0 90px' }}>
        <div className="grid" style={{ gridTemplateColumns: result ? '1fr' : '1.1fr 1fr', gap: 26, alignItems: 'start' }}>
          <div className="card pad">
            <form onSubmit={search} className="stack" style={{ gap: 14 }}>
              <div>
                <label className="lbl" htmlFor="ref">{t('c.reference')}</label>
                <input id="ref" className="inp" value={ref} onChange={(e) => setRef(e.target.value.toUpperCase())} placeholder="AU4K7QP" />
              </div>
              <div>
                <label className="lbl" htmlFor="lname">{t('c.surname')}</label>
                <input id="lname" className="inp" value={last} onChange={(e) => setLast(e.target.value)} placeholder="—" />
              </div>
              {error && <div className="err">{error}</div>}
              <button className="btn btn-primary" type="submit">{t('manage.find')}</button>
            </form>
          </div>

          {!result && (
            <div className="card pad">
              <div className="eyebrow">{t('manage.yourBookings')}</div>
              {local.length === 0 ? (
                <div style={{ marginTop: 12 }}>
                  <p className="muted" style={{ fontSize: 14 }}>{t('manage.empty')}</p>
                  <Link to="/search" className="btn btn-ghost btn-sm" style={{ marginTop: 10 }}>{t('c.search')}</Link>
                </div>
              ) : (
                <div className="stack" style={{ gap: 10, marginTop: 14 }}>
                  {local.map((b) => (
                    <button key={b.ref} className="card pad hover" style={{ textAlign: 'start', boxShadow: 'none' }} onClick={() => open(b)}>
                      <div className="row between">
                        <strong>{b.from} → {b.to}</strong>
                        <span className="tag">{b.ref}</span>
                      </div>
                      <div className="tiny muted" style={{ marginTop: 4 }}>
                        {dateLabel(b.depart)} · {b.flightNumber} · {money(b.total)}
                      </div>
                    </button>
                  ))}
                </div>
              )}
            </div>
          )}
        </div>

        {result && (
          <div className="card pad" style={{ marginTop: 26 }}>
            <div className="row between wrap" style={{ gap: 16 }}>
              <div>
                <div className="eyebrow">{t('manage.itinerary')}</div>
                <div style={{ fontSize: 26, fontWeight: 800, marginTop: 6 }}>
                  {result.from} <span className="muted">→</span> {result.to}
                </div>
                <div className="muted tiny">
                  {L(airportByCode(result.from)!.city)} → {L(airportByCode(result.to)!.city)}
                </div>
              </div>
              <div style={{ textAlign: 'end' }}>
                <div className="tag">{result.flightNumber}</div>
                <div style={{ fontWeight: 800, marginTop: 8 }}>{dateLabel(result.depart)}</div>
                <div className="tiny muted">
                  {result.depart.split('T')[1]} – {result.arrive.split('T')[1]} · {fmtDuration(result.duration)}
                </div>
              </div>
            </div>

            <div className="divider" />

            <div className="grid g3" style={{ gap: 18 }}>
              <div>
                <div className="eyebrow">{t('manage.passengers')}</div>
                <div className="stack" style={{ gap: 6, marginTop: 8 }}>
                  {result.passengers.map((p, i) => (
                    <div key={i} className="row between">
                      <span style={{ fontSize: 14 }}>{p.first} {p.last}</span>
                      <span className="tag">{result.seats[i] || '—'}</span>
                    </div>
                  ))}
                </div>
              </div>
              <div>
                <div className="eyebrow">{t('book.bagsTitle')}</div>
                <div style={{ marginTop: 8, fontSize: 14 }}>{result.bags} × 23 kg</div>
                <button className="btn btn-ghost btn-sm" style={{ marginTop: 10 }} onClick={() => addBag(result)}>
                  {t('book.addBag')} · {money(bagPrice(distanceKm(airportByCode(result.from)!, airportByCode(result.to)!), Math.max(1, result.bags)))}
                </button>
              </div>
              <div>
                <div className="eyebrow">{t('c.total')}</div>
                <div style={{ fontSize: 22, fontWeight: 800, marginTop: 6 }}>{money(result.total)}</div>
                <div className="tiny muted">{t(`c.${result.cabin}`)} · {t(`search.${result.family}`)}</div>
              </div>
            </div>

            <div className="divider" />

            <div className="row wrap" style={{ gap: 10 }}>
              <Link to={`/check-in/${result.ref}`} className="btn btn-primary">
                {result.checkedIn ? t('manage.checkedIn') : t('manage.checkin')}
              </Link>
              <button className="btn btn-ghost" onClick={() => setSeatOpen(seatOpen === null ? 0 : null)}>
                {t('ci.seatChange')}
              </button>
              <button className="btn btn-ghost" onClick={() => cancel(result)} style={{ color: 'var(--danger)' }}>
                {t('manage.cancelBooking')}
              </button>
            </div>

            <p className="tiny muted" style={{ marginTop: 12 }}>
              {result.checkedIn ? t('manage.checkinOpen') : t('manage.checkinClosed')}
            </p>

            {seatOpen !== null && (
              <div style={{ marginTop: 20 }}>
                <SeatPicker
                  flightNumber={result.flightNumber}
                  date={result.date}
                  value={result.seats[seatOpen] || ''}
                  current={result.seats}
                  onChange={(seat) => {
                    const seats = [...result.seats]
                    seats[seatOpen] = seat
                    updateBooking(result.ref, { seats })
                    const next = findBooking(result.ref)!
                    setResult(next)
                    refresh()
                  }}
                />
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  )
}
