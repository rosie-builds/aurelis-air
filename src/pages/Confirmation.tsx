import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { useI18n } from '../i18n'
import { Booking, findBooking, fmtDuration, money } from '../lib/engine'
import { airportByCode } from '../data/airports'

export default function Confirmation() {
  const { ref = '' } = useParams()
  const { t, L, lang } = useI18n()
  const [booking, setBooking] = useState<Booking | undefined>()
  useEffect(() => {
    setBooking(findBooking(ref))
  }, [ref])

  if (!booking) {
    return (
      <div className="page">
        <div className="container" style={{ padding: '130px 0', textAlign: 'center' }}>
          <h1 className="h2">{t('manage.notFound')}</h1>
          <div className="row" style={{ justifyContent: 'center', gap: 12, marginTop: 22 }}>
            <Link to="/manage" className="btn btn-primary">{t('nav.manage')}</Link>
            <Link to="/search" className="btn btn-ghost">{t('c.search')}</Link>
          </div>
        </div>
      </div>
    )
  }

  const from = airportByCode(booking.from)!
  const to = airportByCode(booking.to)!
  const dateLabel = new Date(booking.depart).toLocaleDateString(lang === 'ar' ? 'ar-EG' : 'en-GB', {
    weekday: 'long', day: 'numeric', month: 'long',
  })

  return (
    <div className="page">
      <div className="container" style={{ padding: '120px 0 90px', maxWidth: 860 }}>
        <div style={{ textAlign: 'center' }}>
          <div
            style={{
              width: 62, height: 62, borderRadius: 999, background: 'var(--good-soft)', color: 'var(--good)',
              display: 'grid', placeItems: 'center', margin: '0 auto 20px', fontSize: 28,
            }}
            aria-hidden="true"
          >
            ✓
          </div>
          <h1 className="h2">{t('book.confirmTitle')}</h1>
          <p className="lede" style={{ margin: '12px auto 0' }}>{t('book.confirmBody')}</p>
        </div>

        <div className="card pad" style={{ marginTop: 30 }}>
          <div className="row between wrap" style={{ gap: 16 }}>
            <div>
              <div className="eyebrow">{t('c.reference')}</div>
              <div style={{ fontFamily: 'var(--sans)', fontSize: 34, fontWeight: 800, letterSpacing: '0.06em' }}>{booking.ref}</div>
            </div>
            <div style={{ textAlign: 'end' }}>
              <div className="eyebrow">{t('c.total')}</div>
              <div style={{ fontSize: 26, fontWeight: 800 }}>{money(booking.total)}</div>
            </div>
          </div>

          <div className="divider" />

          <div className="row between wrap" style={{ gap: 20 }}>
            <div>
              <div style={{ fontSize: 26, fontWeight: 800 }}>
                {booking.from} <span className="muted">→</span> {booking.to}
              </div>
              <div className="muted" style={{ marginTop: 4 }}>
                {L(from.city)} → {L(to.city)}
              </div>
            </div>
            <div style={{ textAlign: 'end' }}>
              <div className="muted tiny">{dateLabel}</div>
              <div style={{ fontWeight: 800 }}>
                {booking.depart.split('T')[1]} – {booking.arrive.split('T')[1]}
              </div>
              <div className="tiny muted">{fmtDuration(booking.duration)} · {booking.flightNumber}</div>
            </div>
          </div>

          <div className="divider" />

          <div className="grid g2" style={{ gap: 16 }}>
            <div>
              <div className="eyebrow">{t('manage.passengers')}</div>
              <div className="stack" style={{ gap: 4, marginTop: 8 }}>
                {booking.passengers.map((p, i) => (
                  <div key={i} className="row between">
                    <span style={{ fontSize: 14 }}>{p.title} {p.first} {p.last}</span>
                    <span className="tag">{booking.seats[i] || '—'}</span>
                  </div>
                ))}
              </div>
            </div>
            <div>
              <div className="eyebrow">{t('c.included')}</div>
              <div className="stack" style={{ gap: 4, marginTop: 8, fontSize: 14 }}>
                <span>{t(`c.${booking.cabin}`)} · {t(`search.${booking.family}`)}</span>
                <span className="muted">{booking.bags} × 23 kg</span>
                <span className="muted">{booking.contact.email}</span>
              </div>
            </div>
          </div>

          <div className="row wrap" style={{ gap: 10, marginTop: 26 }}>
            <Link to={`/check-in/${booking.ref}`} className="btn btn-primary">
              {t('book.boardingPass')}
            </Link>
            <Link to={`/manage?ref=${booking.ref}`} className="btn btn-ghost">
              {t('book.manageCta')}
            </Link>
          </div>
        </div>

        <p className="tiny muted" style={{ textAlign: 'center', marginTop: 18 }}>{t('foot.fictional')}</p>
      </div>
    </div>
  )
}
