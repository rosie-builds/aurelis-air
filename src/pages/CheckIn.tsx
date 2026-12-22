import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { useI18n } from '../i18n'
import { Booking, findBooking, updateBooking } from '../lib/engine'
import BoardingPass from '../components/BoardingPass'
import SeatPicker from '../components/SeatPicker'
import { airportByCode } from '../data/airports'

export default function CheckIn() {
  const { ref = '' } = useParams()
  const { t, L } = useI18n()
  const [booking, setBooking] = useState<Booking | null>(null)
  const [seat, setSeat] = useState('')
  const [done, setDone] = useState(false)

  useEffect(() => {
    const b = findBooking(ref)
    if (b) {
      setBooking(b)
      setDone(!!b.checkedIn)
      setSeat(b.seats[0] || '')
    }
  }, [ref])

  if (!booking) {
    return (
      <div className="page">
        <div className="container" style={{ padding: '130px 0', textAlign: 'center' }}>
          <h1 className="h2">{t('manage.notFound')}</h1>
          <Link to="/manage" className="btn btn-primary" style={{ marginTop: 20 }}>{t('nav.manage')}</Link>
        </div>
      </div>
    )
  }

  const seats = booking.seats.length ? booking.seats : Array.from({ length: booking.passengers.length }, () => '')

  const confirm = () => {
    const next = seats.map((s, i) => (i === 0 && seat ? seat : s || '12A'))
    updateBooking(booking.ref, { seats: next, checkedIn: true, gate: 'B12' })
    const b = findBooking(booking.ref)!
    setBooking(b)
    setDone(true)
  }

  return (
    <div className="page">
      <div className="hero-page" style={{ paddingBottom: 28 }}>
        <div className="container">
          <div className="crumbs">
            <Link to="/manage">{t('nav.manage')}</Link> <span>/</span> <span>{t('ci.title')}</span>
          </div>
          <h1 className="h2">{done ? t('ci.done') : t('ci.title')}</h1>
          <p className="lede" style={{ marginTop: 10 }}>{done ? t('ci.passNote') : t('ci.sub')}</p>
        </div>
      </div>

      <div className="container" style={{ padding: '32px 0 90px' }}>
        <div className="card pad" style={{ marginBottom: 22 }}>
          <div className="row between wrap" style={{ gap: 14 }}>
            <div>
              <div className="eyebrow">{t('c.reference')} · {booking.ref}</div>
              <div style={{ fontSize: 22, fontWeight: 800, marginTop: 4 }}>
                {booking.from} → {booking.to}
              </div>
              <div className="tiny muted">
                {L(airportByCode(booking.from)!.city)} → {L(airportByCode(booking.to)!.city)} · {booking.flightNumber}
              </div>
            </div>
            <div className="tag gold">{done ? t('manage.checkedIn') : t('manage.checkinOpen')}</div>
          </div>
        </div>

        {!done && (
          <div className="card pad" style={{ marginBottom: 22 }}>
            <h2 className="h3">{t('book.seatsTitle')}</h2>
            <p className="tiny muted" style={{ marginBottom: 16 }}>{t('book.seatsNote')}</p>
            <SeatPicker
              flightNumber={booking.flightNumber}
              date={booking.date}
              value={seat}
              current={seats}
              onChange={(s) => setSeat(s)}
            />
            <button className="btn btn-primary btn-lg" style={{ marginTop: 22 }} onClick={confirm}>
              {t('ci.confirm')}
            </button>
          </div>
        )}

        {done && (
          <div className="stack" style={{ gap: 18 }}>
            {booking.passengers.map((p, i) => (
              <BoardingPass key={i} booking={booking} seat={seats[i] || '12A'} index={i} />
            ))}
            <div className="row wrap" style={{ gap: 10 }}>
              <Link to="/manage" className="btn btn-ghost">{t('nav.manage')}</Link>
              <button className="btn btn-ghost" onClick={() => window.print()}>{t('c.print')}</button>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
