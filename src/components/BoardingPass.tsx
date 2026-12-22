import { useMemo } from 'react'
import { useI18n } from '../i18n'
import { Booking } from '../lib/engine'
import { airportByCode } from '../data/airports'

function hash(s: string) {
  let h = 2166136261
  for (let i = 0; i < s.length; i++) {
    h ^= s.charCodeAt(i)
    h = Math.imul(h, 16777619)
  }
  return h >>> 0
}

export function QrCode({ value, size = 128 }: { value: string; size?: number }) {
  const cells = 25
  const grid = useMemo(() => {
    const out: boolean[][] = []
    let seed = hash(value)
    const next = () => {
      seed ^= seed << 13; seed >>>= 0
      seed ^= seed >> 17
      seed ^= seed << 5; seed >>>= 0
      return seed / 4294967296
    }
    for (let y = 0; y < cells; y++) {
      const row: boolean[] = []
      for (let x = 0; x < cells; x++) row.push(next() > 0.52)
      out.push(row)
    }
    // finder patterns
    const finder = (ox: number, oy: number) => {
      for (let y = 0; y < 7; y++)
        for (let x = 0; x < 7; x++) {
          const edge = x === 0 || y === 0 || x === 6 || y === 6
          const core = x >= 2 && x <= 4 && y >= 2 && y <= 4
          out[oy + y][ox + x] = edge || core
        }
    }
    finder(0, 0); finder(cells - 7, 0); finder(0, cells - 7)
    for (let i = 0; i < 8; i++) {
      out[6][i] = i % 2 === 0
      out[i][6] = i % 2 === 0
    }
    return out
  }, [value])

  const px = size / cells
  return (
    <svg className="qr" width={size} height={size} viewBox={`0 0 ${size} ${size}`} role="img" aria-label={`Code ${value}`}>
      <rect width={size} height={size} fill="#fff" />
      {grid.map((row, y) =>
        row.map((on, x) =>
          on ? <rect key={`${x}-${y}`} x={x * px} y={y * px} width={px} height={px} fill="#0b1526" /> : null
        )
      )}
    </svg>
  )
}

export default function BoardingPass({ booking, seat, index }: { booking: Booking; seat: string; index: number }) {
  const { t, L, lang } = useI18n()
  const from = airportByCode(booking.from)!
  const to = airportByCode(booking.to)!
  const pax = booking.passengers[index]
  const dep = booking.depart.split('T')[1]
  const arr = booking.arrive.split('T')[1]
  const board = useMemo(() => {
    const [h, m] = dep.split(':').map(Number)
    const total = h * 60 + m - 40
    return `${String(Math.floor(total / 60)).padStart(2, '0')}:${String(total % 60).padStart(2, '0')}`
  }, [dep])
  const zone = booking.cabin === 'business' ? '1' : booking.family === 'flex' ? '2' : '3'
  const seq = String(20 + (index + 1) * 7)

  return (
    <div className="bp">
      <div className="bp-main">
        <div className="bp-head">
          <div>
            <div className="eyebrow">AURELIS AIR</div>
            <div style={{ fontWeight: 800, letterSpacing: '0.14em', fontSize: 12, marginTop: 6 }}>{t('ci.passTitle').toUpperCase()}</div>
          </div>
          <div style={{ textAlign: 'end' }}>
            <div className="bp-k">{t('c.reference')}</div>
            <div style={{ fontWeight: 800, fontSize: 18, letterSpacing: '0.06em' }}>{booking.ref}</div>
          </div>
        </div>

        <div className="bp-route">
          <div>
            <div className="bp-code">{booking.from}</div>
            <div className="flight-code">{L(from.city)}</div>
          </div>
          <div style={{ flex: 1, textAlign: 'center' }}>
            <svg width="100%" height="22" viewBox="0 0 100 22" preserveAspectRatio="none" aria-hidden="true">
              <line x1="2" y1="11" x2="98" y2="11" stroke="var(--line-strong)" strokeDasharray="3 3" />
              <circle cx="2" cy="11" r="2.6" fill="var(--ink)" />
              <circle cx="98" cy="11" r="2.6" fill="var(--ink)" />
            </svg>
            <div className="flight-code">{booking.flightNumber}</div>
          </div>
          <div style={{ textAlign: 'end' }}>
            <div className="bp-code">{booking.to}</div>
            <div className="flight-code">{L(to.city)}</div>
          </div>
        </div>

        <div className="bp-grid">
          <div>
            <div className="bp-k">{t('c.name')}</div>
            <div className="bp-v">{`${pax.first} ${pax.last}`.toUpperCase()}</div>
          </div>
          <div>
            <div className="bp-k">{t('c.date')}</div>
            <div className="bp-v">{new Date(booking.depart).toLocaleDateString(lang === 'ar' ? 'ar-EG' : 'en-GB', { day: '2-digit', month: 'short' })}</div>
          </div>
          <div>
            <div className="bp-k">{t('c.boarding')}</div>
            <div className="bp-v">{board}</div>
          </div>
          <div>
            <div className="bp-k">{t('c.depart')}</div>
            <div className="bp-v">{dep}</div>
          </div>
          <div>
            <div className="bp-k">{t('ci.gate')}</div>
            <div className="bp-v">{booking.gate || 'B12'}</div>
          </div>
          <div>
            <div className="bp-k">{t('c.seat')}</div>
            <div className="bp-v">{seat}</div>
          </div>
          <div>
            <div className="bp-k">{t('ci.zone')}</div>
            <div className="bp-v">{zone}</div>
          </div>
          <div>
            <div className="bp-k">{t('ci.sequence')}</div>
            <div className="bp-v">{seq}</div>
          </div>
        </div>

        <div className="tiny muted" style={{ marginTop: 16 }}>
          {t('ci.passNote')} · {t('ci.bagDrop')}
        </div>
      </div>

      <div className="bp-side">
        <QrCode value={`${booking.ref}-${seat}-${booking.flightNumber}`} size={116} />
        <div style={{ textAlign: 'center' }}>
          <div className="bp-k">{booking.from} → {booking.to}</div>
          <div style={{ fontWeight: 800, letterSpacing: '0.08em' }}>{booking.ref}</div>
          <div className="tiny muted">{t('c.seat')} {seat}</div>
        </div>
      </div>
    </div>
  )
}
