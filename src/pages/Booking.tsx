import { useMemo, useState } from 'react'
import { Link, useNavigate, useSearchParams } from 'react-router-dom'
import { airportByCode } from '../data/airports'
import { useI18n } from '../i18n'
import {
  Cabin,
  Family,
  FAMILY_META,
  Flight,
  Passenger,
  bagPrice,
  distanceKm,
  fareFor,
  fmtDuration,
  money,
  newReference,
  saveBooking,
  schedule,
  seatMap,
  seatPrice,
  taxesFor,
} from '../lib/engine'

type SeatPick = { seat: string; price: number }

function seatKind(row: number): 'front' | 'legroom' | 'standard' {
  if (row <= 3) return 'front'
  if (row === 10 || row === 11) return 'legroom'
  return 'standard'
}

export default function Booking() {
  const [params] = useSearchParams()
  const nav = useNavigate()
  const { t, L, lang } = useI18n()

  const from = params.get('from') || 'CAI'
  const to = params.get('to') || 'LHR'
  const date = params.get('date') || ''
  const flightId = params.get('flight') || ''
  const cabin = (params.get('cabin') as Cabin) || 'economy'
  const family = (params.get('family') as Family) || 'classic'
  const paxRaw = (params.get('pax') || '1-0-0').split('-').map((n) => parseInt(n, 10) || 0)
  const adults = Math.max(1, paxRaw[0])
  const children = paxRaw[1] || 0
  const infants = paxRaw[2] || 0
  const count = adults + children + infants

  const flight: Flight | undefined = useMemo(
    () => schedule(from, to, date).find((f) => f.id === flightId) || schedule(from, to, date)[0],
    [from, to, date, flightId]
  )

  const [step, setStep] = useState(1)
  const [pax, setPax] = useState<Passenger[]>(() =>
    Array.from({ length: count }, (_, i) => ({
      title: i < adults ? 'Mr' : 'Mx',
      first: '',
      last: '',
      dob: '',
      type: i < adults ? 'adult' : i < adults + children ? 'child' : 'infant',
    }))
  )
  const [contact, setContact] = useState({ email: '', phone: '' })
  const [extraBags, setExtraBags] = useState(0)
  const [seats, setSeats] = useState<(SeatPick | null)[]>(() => Array.from({ length: count }, () => null))
  const [seatFor, setSeatFor] = useState(0)
  const [card, setCard] = useState({ name: '', number: '', exp: '', cvc: '' })
  const [agree, setAgree] = useState(false)
  const [error, setError] = useState('')

  const f = airportByCode(from)!
  const dest = airportByCode(to)!
  const km = distanceKm(f, dest)
  const fare = flight ? fareFor(flight, cabin, family) : null
  const meta = FAMILY_META[family]

  const includedBags = meta.checked * count
  const bagTotal = extraBags > 0 ? bagPrice(km, 1) * extraBags : 0
  const seatTotal = seats.reduce((s, x) => s + (x ? x.price : 0), 0)
  const fareTotal = (fare?.price || 0) * count
  const taxTotal = (fare ? taxesFor(fare.price) : 0) * count
  const total = fareTotal + bagTotal + seatTotal + taxTotal

  const sm = useMemo(() => (flight ? seatMap(flight.number, date) : { rows: 0, letters: [], taken: new Set<string>() }), [flight, date])

  const stepValid = () => {
    if (step === 1) {
      if (!contact.email.includes('@')) return false
      if (contact.phone.trim().length < 6) return false
      return pax.every((p) => p.first.trim().length > 1 && p.last.trim().length > 1)
    }
    if (step === 3) {
      const filled = card.name.trim() && card.number.replace(/\s/g, '').length >= 15 && card.exp.length >= 4 && card.cvc.length >= 3
      return !!filled && agree
    }
    return true
  }

  const next = () => {
    if (!stepValid()) {
      setError(t('book.missing'))
      return
    }
    setError('')
    if (step < 3) {
      setStep(step + 1)
      window.scrollTo({ top: 0, behavior: 'smooth' })
      return
    }
    // pay
    if (!flight || !fare) return
    const ref = newReference()
    saveBooking({
      ref,
      created: new Date().toISOString(),
      from,
      to,
      date,
      flightNumber: flight.number,
      depart: flight.depart,
      arrive: flight.arrive,
      duration: flight.duration,
      aircraft: flight.aircraft,
      stops: flight.stops,
      via: flight.via,
      cabin,
      family,
      passengers: pax,
      contact,
      bags: includedBags + extraBags,
      seats: seats.map((s) => s?.seat || ''),
      fareTotal,
      bagTotal,
      seatTotal,
      taxes: taxTotal,
      total,
      milesEarned: (fare.miles || 0) * count,
      status: 'confirmed',
    })
    nav(`/confirmation/${ref}`)
  }

  if (!flight || !fare) {
    return (
      <div className="page">
        <div className="container" style={{ padding: '120px 0' }}>
          <h1 className="h2">{t('search.noFlights')}</h1>
          <Link className="btn btn-primary" to="/search" style={{ marginTop: 18 }}>
            {t('c.search')}
          </Link>
        </div>
      </div>
    )
  }

  const dateLabel = new Date(date + 'T12:00:00').toLocaleDateString(lang === 'ar' ? 'ar-EG' : 'en-GB', {
    weekday: 'short',
    day: 'numeric',
    month: 'short',
  })

  return (
    <div className="page">
      <div className="hero-page" style={{ paddingTop: 104, paddingBottom: 22 }}>
        <div className="container">
          <div className="crumbs">
            <Link to="/">{t('brand.name')}</Link> <span>/</span> <Link to={`/search?from=${from}&to=${to}&date=${date}&pax=${paxRaw.join('-')}&cabin=${cabin}&type=oneway`}>{t('c.search')}</Link> <span>/</span>
            <span>{t('book.yourTrip')}</span>
          </div>
          <div className="row between wrap" style={{ gap: 18 }}>
            <h1 className="h2" style={{ fontSize: 'clamp(26px,3.2vw,38px)' }}>
              {L(f.city)} → {L(dest.city)}
            </h1>
            <div className="steps" aria-label="progress">
              {[1, 2, 3].map((n) => (
                <span key={n} style={{ display: 'contents' }}>
                  <span className={`step ${step === n ? 'on' : step > n ? 'done' : ''}`}>
                    <span className="n">{step > n ? '✓' : n}</span>
                    {t(`book.step${n}`)}
                  </span>
                  {n < 3 && <span className="step-sep" />}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="container" style={{ paddingTop: 30, paddingBottom: 90 }}>
        <div className="grid" style={{ gridTemplateColumns: '1.6fr 1fr', alignItems: 'start', gap: 26 }}>
          <div className="stack" style={{ gap: 18 }}>
            {step === 1 && (
              <>
                <div className="card pad">
                  <h2 className="h3" style={{ marginBottom: 4 }}>{t('book.step1')}</h2>
                  <p className="tiny muted" style={{ marginBottom: 18 }}>
                    {count} {count === 1 ? t('c.passenger') : t('c.passengers')} · {t(`c.${cabin}`)} · {t(`search.${family}`)}
                  </p>
                  <div className="stack" style={{ gap: 18 }}>
                    {pax.map((p, i) => (
                      <div key={i} className="card pad" style={{ background: 'var(--surface-2)', boxShadow: 'none' }}>
                        <div className="row between" style={{ marginBottom: 12 }}>
                          <strong style={{ fontSize: 13.5 }}>
                            {t('book.passenger')} {i + 1}
                          </strong>
                          <span className="tag">{t(`book.${p.type}`)}</span>
                        </div>
                        <div className="form-grid" style={{ gridTemplateColumns: '0.5fr 1fr 1fr' }}>
                          <div>
                            <label className="lbl" htmlFor={`ttl-${i}`}>{t('book.title')}</label>
                            <select
                              id={`ttl-${i}`}
                              className="inp"
                              value={p.title}
                              onChange={(e) => setPax(pax.map((x, j) => (j === i ? { ...x, title: e.target.value } : x)))}
                            >
                              {['Mr', 'Ms', 'Mrs', 'Dr', 'Mx'].map((x) => (
                                <option key={x}>{x}</option>
                              ))}
                            </select>
                          </div>
                          <div>
                            <label className="lbl" htmlFor={`fn-${i}`}>{t('book.first')}</label>
                            <input
                              id={`fn-${i}`}
                              className="inp"
                              value={p.first}
                              onChange={(e) => setPax(pax.map((x, j) => (j === i ? { ...x, first: e.target.value } : x)))}
                            />
                          </div>
                          <div>
                            <label className="lbl" htmlFor={`ln-${i}`}>{t('book.last')}</label>
                            <input
                              id={`ln-${i}`}
                              className="inp"
                              value={p.last}
                              onChange={(e) => setPax(pax.map((x, j) => (j === i ? { ...x, last: e.target.value } : x)))}
                            />
                          </div>
                        </div>
                        <div style={{ marginTop: 12, maxWidth: 260 }}>
                          <label className="lbl" htmlFor={`dob-${i}`}>{t('book.dob')}</label>
                          <input
                            id={`dob-${i}`}
                            type="date"
                            className="inp"
                            value={p.dob}
                            onChange={(e) => setPax(pax.map((x, j) => (j === i ? { ...x, dob: e.target.value } : x)))}
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="card pad">
                  <h2 className="h3">{t('book.contactTitle')}</h2>
                  <p className="tiny muted" style={{ marginBottom: 16 }}>{t('book.contactNote')}</p>
                  <div className="form-grid">
                    <div>
                      <label className="lbl" htmlFor="email">{t('c.email')}</label>
                      <input id="email" className="inp" type="email" value={contact.email} onChange={(e) => setContact({ ...contact, email: e.target.value })} placeholder="you@example.com" />
                    </div>
                    <div>
                      <label className="lbl" htmlFor="phone">{t('c.phone')}</label>
                      <input id="phone" className="inp" value={contact.phone} onChange={(e) => setContact({ ...contact, phone: e.target.value })} placeholder="+20 ..." />
                    </div>
                  </div>
                </div>
              </>
            )}

            {step === 2 && (
              <>
                <div className="card pad">
                  <div className="row between wrap">
                    <h2 className="h3">{t('book.seatsTitle')}</h2>
                    <span className="tiny muted">{t('book.seatsNote')}</span>
                  </div>

                  <div className="row wrap" style={{ gap: 8, margin: '16px 0' }}>
                    {pax.map((p, i) => (
                      <button key={i} className={`btn btn-sm ${seatFor === i ? 'btn-primary' : 'btn-ghost'}`} onClick={() => setSeatFor(i)}>
                        {p.first || `${t('book.passenger')} ${i + 1}`} · {seats[i]?.seat || '—'}
                      </button>
                    ))}
                  </div>

                  <div className="seat-map" role="group" aria-label={t('book.seatsTitle')}>
                    {Array.from({ length: sm.rows }, (_, r) => {
                      const row = r + 1
                      const kind = seatKind(row)
                      return (
                        <div className="seat-row" key={row}>
                          <span className="tiny muted" style={{ width: 18, textAlign: 'center' }}>{row}</span>
                          {sm.letters.map((letter, li) => {
                            const id = `${row}${letter}`
                            const taken = sm.taken.has(id)
                            const chosen = seats[seatFor]?.seat === id
                            const price = seatPrice(kind)
                            return (
                              <span key={letter} style={{ display: 'contents' }}>
                                {li === 3 && <span className="aisle" />}
                                <button
                                  type="button"
                                  disabled={taken}
                                  className={`seat ${taken ? 'taken' : 'free'} ${chosen ? 'sel' : ''} ${kind === 'legroom' ? 'prem' : ''}`}
                                  title={`${id} · ${price ? money(price) : t('c.free')}`}
                                  onClick={() =>
                                    setSeats(seats.map((s, i) => (i === seatFor ? { seat: id, price } : s)))
                                  }
                                >
                                  {letter}
                                </button>
                              </span>
                            )
                          })}
                        </div>
                      )
                    })}
                  </div>
                  <div className="row wrap tiny muted" style={{ gap: 16, marginTop: 16, justifyContent: 'center' }}>
                    <span>{t('book.standard')} · {t('c.free')}</span>
                    <span>{t('book.front')} · {money(19)}</span>
                    <span>{t('book.legroom')} · {money(34)}</span>
                  </div>
                </div>

                <div className="card pad">
                  <h2 className="h3">{t('book.bagsTitle')}</h2>
                  <p className="tiny muted" style={{ marginBottom: 16 }}>
                    {includedBags > 0 ? t('book.bagsNote', { n: meta.checked }) : t('book.bagsNone')}
                  </p>
                  <div className="row between wrap" style={{ gap: 12 }}>
                    <div className="row" style={{ gap: 10 }}>
                      <button className="btn btn-ghost btn-sm" onClick={() => setExtraBags(Math.max(0, extraBags - 1))} aria-label="-">
                        −
                      </button>
                      <strong style={{ minWidth: 90, textAlign: 'center' }}>
                        {extraBags} {t('book.bagsTitle').toLowerCase()}
                      </strong>
                      <button className="btn btn-ghost btn-sm" onClick={() => setExtraBags(Math.min(6, extraBags + 1))} aria-label="+">
                        +
                      </button>
                    </div>
                    <span className="muted">
                      {money(bagPrice(km, 1))} {t('c.perBag')}
                    </span>
                  </div>
                </div>
              </>
            )}

            {step === 3 && (
              <>
                <div className="card pad">
                  <h2 className="h3">{t('book.payTitle')}</h2>
                  <p className="tiny muted" style={{ marginBottom: 16 }}>{t('book.payNote')}</p>
                  <div className="stack">
                    <div>
                      <label className="lbl" htmlFor="cn">{t('book.cardName')}</label>
                      <input id="cn" className="inp" value={card.name} onChange={(e) => setCard({ ...card, name: e.target.value })} />
                    </div>
                    <div>
                      <label className="lbl" htmlFor="cnum">{t('book.cardNumber')}</label>
                      <input id="cnum" className="inp" inputMode="numeric" value={card.number} onChange={(e) => setCard({ ...card, number: e.target.value })} placeholder="4242 4242 4242 4242" />
                    </div>
                    <div className="form-grid">
                      <div>
                        <label className="lbl" htmlFor="cexp">{t('book.expiry')}</label>
                        <input id="cexp" className="inp" value={card.exp} onChange={(e) => setCard({ ...card, exp: e.target.value })} placeholder="04/29" />
                      </div>
                      <div>
                        <label className="lbl" htmlFor="ccvc">{t('book.cvc')}</label>
                        <input id="ccvc" className="inp" value={card.cvc} onChange={(e) => setCard({ ...card, cvc: e.target.value })} placeholder="123" />
                      </div>
                    </div>
                    <button
                      className="btn btn-ghost btn-sm"
                      style={{ alignSelf: 'flex-start' }}
                      onClick={() => setCard({ name: `${pax[0].first} ${pax[0].last}`.trim() || 'Demo Passenger', number: '4242 4242 4242 4242', exp: '04/29', cvc: '123' })}
                    >
                      {t('book.demoCard')}
                    </button>
                  </div>
                </div>

                <div className="card pad">
                  <label className="check" style={{ alignItems: 'flex-start', gap: 10 }}>
                    <input type="checkbox" checked={agree} onChange={(e) => setAgree(e.target.checked)} style={{ marginTop: 3 }} />
                    <span style={{ fontSize: 13.5 }}>{t('book.agree')}</span>
                  </label>
                </div>
              </>
            )}

            {error && <div className="err">{error}</div>}

            <div className="row between">
              <button
                className="btn btn-ghost"
                onClick={() => (step === 1 ? nav(-1) : setStep(step - 1))}
              >
                {t('c.back')}
              </button>
              <button className="btn btn-primary btn-lg" onClick={next}>
                {step === 3 ? `${t('book.pay')} · ${money(total)}` : t('c.next')}
              </button>
            </div>
          </div>

          <aside className="card pad summary">
            <div className="eyebrow">{t('book.summary')}</div>
            <div style={{ marginTop: 14 }}>
              <div className="row between">
                <strong style={{ fontSize: 15 }}>
                  {from} → {to}
                </strong>
                <span className="tag">{flight.number}</span>
              </div>
              <div className="tiny muted" style={{ marginTop: 4 }}>
                {dateLabel} · {flight.depart.split('T')[1]}–{flight.arrive.split('T')[1]} · {fmtDuration(flight.duration)}
              </div>
              <div className="tiny muted" style={{ marginTop: 2 }}>
                {flight.aircraft} · {t(`c.${cabin}`)} · {t(`search.${family}`)}
              </div>
            </div>

            <div className="divider" style={{ margin: '16px 0' }} />

            <div className="sum-row">
              <span>
                {t('c.fare')} × {count}
              </span>
              <span>{money(fareTotal)}</span>
            </div>
            <div className="sum-row">
              <span>{t('book.bagsTitle')} ({extraBags} + {includedBags} {t('c.included')})</span>
              <span>{bagTotal ? money(bagTotal) : t('c.free')}</span>
            </div>
            <div className="sum-row">
              <span>{t('c.seat')}{seats.some((x) => x) ? ` · ${seats.map((x) => x?.seat).filter(Boolean).join(', ')}` : ''}</span>
              <span>{seatTotal ? money(seatTotal) : t('c.free')}</span>
            </div>
            <div className="sum-row">
              <span>{t('c.taxes')}</span>
              <span>{money(taxTotal)}</span>
            </div>
            <div className="sum-row total">
              <span>{t('c.total')}</span>
              <span>{money(total)}</span>
            </div>
            <div className="tiny muted" style={{ marginTop: 12 }}>
              +{((fare.miles || 0) * count).toLocaleString('en-US')} {t('loy.balance')}
            </div>
          </aside>
        </div>
      </div>
    </div>
  )
}
