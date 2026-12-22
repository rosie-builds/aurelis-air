import { useMemo } from 'react'
import { useI18n } from '../i18n'
import { money, seatMap, seatPrice } from '../lib/engine'

export function seatKind(row: number): 'front' | 'legroom' | 'standard' {
  if (row <= 3) return 'front'
  if (row === 10 || row === 11) return 'legroom'
  return 'standard'
}

export default function SeatPicker({
  flightNumber,
  date,
  value,
  onChange,
  current,
}: {
  flightNumber: string
  date: string
  value: string
  onChange: (seat: string, price: number) => void
  current?: string[]
}) {
  const { t } = useI18n()
  const sm = useMemo(() => seatMap(flightNumber, date), [flightNumber, date])

  return (
    <div>
      <div className="seat-map" role="group" aria-label={t('book.seatsTitle')}>
        {Array.from({ length: sm.rows }, (_, r) => {
          const row = r + 1
          const kind = seatKind(row)
          return (
            <div className="seat-row" key={row}>
              <span className="tiny muted" style={{ width: 18, textAlign: 'center' }}>{row}</span>
              {sm.letters.map((letter, li) => {
                const id = `${row}${letter}`
                const taken = sm.taken.has(id) && !(current || []).includes(id)
                return (
                  <span key={letter} style={{ display: 'contents' }}>
                    {li === 3 && <span className="aisle" />}
                    <button
                      type="button"
                      disabled={taken}
                      className={`seat ${taken ? 'taken' : 'free'} ${value === id ? 'sel' : ''} ${kind === 'legroom' ? 'prem' : ''}`}
                      title={`${id} · ${seatPrice(kind) ? money(seatPrice(kind)) : t('c.free')}`}
                      onClick={() => onChange(id, seatPrice(kind))}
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
      <div className="row wrap tiny muted" style={{ gap: 16, marginTop: 14, justifyContent: 'center' }}>
        <span>{t('book.standard')} · {t('c.free')}</span>
        <span>{t('book.front')} · {money(19)}</span>
        <span>{t('book.legroom')} · {money(34)}</span>
      </div>
    </div>
  )
}
