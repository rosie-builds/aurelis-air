import { useMemo, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { AIRPORTS, airportByCode } from '../data/airports'
import { useI18n } from '../i18n'
import { todayISO } from '../lib/engine'

export type SearchState = {
  type: 'oneway' | 'return'
  from: string
  to: string
  date: string
  ret: string
  adults: number
  children: number
  infants: number
  cabin: 'economy' | 'premium' | 'business'
}

export function searchToQuery(s: SearchState) {
  const p = new URLSearchParams()
  p.set('from', s.from)
  p.set('to', s.to)
  p.set('date', s.date)
  if (s.type === 'return') p.set('ret', s.ret)
  p.set('pax', `${s.adults}-${s.children}-${s.infants}`)
  p.set('cabin', s.cabin)
  p.set('type', s.type)
  return p.toString()
}

export function parseQuery(q: URLSearchParams): SearchState {
  const today = todayISO()
  const pax = (q.get('pax') || '1-0-0').split('-').map((n) => parseInt(n, 10) || 0)
  return {
    type: (q.get('type') as 'oneway' | 'return') || 'oneway',
    from: q.get('from') || 'CAI',
    to: q.get('to') || 'LHR',
    date: q.get('date') || today,
    ret: q.get('ret') || today,
    adults: Math.min(6, Math.max(1, pax[0] || 1)),
    children: pax[1] || 0,
    infants: pax[2] || 0,
    cabin: (q.get('cabin') as SearchState['cabin']) || 'economy',
  }
}

export default function SearchPanel({ initial, compact }: { initial?: Partial<SearchState>; compact?: boolean }) {
  const { t, L } = useI18n()
  const nav = useNavigate()
  const today = todayISO()
  const [s, setS] = useState<SearchState>({
    type: 'oneway',
    from: 'CAI',
    to: 'LHR',
    date: today,
    ret: today,
    adults: 1,
    children: 0,
    infants: 0,
    cabin: 'economy',
    ...initial,
  })
  const [error, setError] = useState('')

  const set = (patch: Partial<SearchState>) => setS((prev) => ({ ...prev, ...patch }))

  const paxLabel = useMemo(() => {
    const parts: string[] = []
    const one = (n: number, single: string, many: string) => `${n} ${t(n === 1 ? single : many)}`
    if (s.adults) parts.push(one(s.adults, 'c.adult', 'c.adults'))
    if (s.children) parts.push(one(s.children, 'c.child', 'c.children'))
    if (s.infants) parts.push(one(s.infants, 'c.infant', 'c.infants'))
    return parts.join(', ')
  }, [s.adults, s.children, s.infants, t])

  const submit = (e: React.FormEvent) => {
    e.preventDefault()
    if (s.from === s.to) {
      setError(t('c.from') + ' / ' + t('c.to'))
      return
    }
    setError('')
    nav(`/search?${searchToQuery(s)}`)
  }

  const swap = () => set({ from: s.to, to: s.from })

  return (
    <form className="search-card" onSubmit={submit} aria-label={t('c.search')}>
      <div className="search-tabs" role="tablist">
        <button type="button" className={`search-tab ${s.type === 'oneway' ? 'on' : ''}`} onClick={() => set({ type: 'oneway' })}>
          {t('c.oneWay')}
        </button>
        <button type="button" className={`search-tab ${s.type === 'return' ? 'on' : ''}`} onClick={() => set({ type: 'return' })}>
          {t('c.roundTrip')}
        </button>
        <button type="button" className="swap-pill" onClick={swap} aria-label="Swap origin and destination">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9">
            <path d="M7 7h11l-3-3M17 17H6l3 3" />
          </svg>
        </button>
        <span style={{ marginInlineStart: 'auto', alignSelf: 'center', paddingInlineEnd: 10, fontSize: 12, color: 'var(--muted)' }}>
          {t('home.marquee1')}
        </span>
      </div>

      <div className="search-grid">
        <div className="field">
          <label htmlFor="from">{t('c.from')}</label>
          <select id="from" value={s.from} onChange={(e) => set({ from: e.target.value })}>
            {AIRPORTS.map((a) => (
              <option key={a.code} value={a.code}>
                {L(a.city)} ({a.code})
              </option>
            ))}
          </select>
        </div>

        <div className="field">
          <label htmlFor="to">{t('c.to')}</label>
          <select id="to" value={s.to} onChange={(e) => set({ to: e.target.value })}>
            {AIRPORTS.map((a) => (
              <option key={a.code} value={a.code}>
                {L(a.city)} ({a.code})
              </option>
            ))}
          </select>
        </div>

        <div className="field">
          <label htmlFor="date">{t('c.depart')}</label>
          <input id="date" type="date" min={today} value={s.date} onChange={(e) => set({ date: e.target.value })} />
        </div>

        <div className="field">
          <label htmlFor="ret">{t('c.return')}</label>
          <input
            id="ret"
            type="date"
            min={s.date}
            value={s.ret}
            disabled={s.type !== 'return'}
            onChange={(e) => set({ ret: e.target.value })}
            style={{ opacity: s.type === 'return' ? 1 : 0.45 }}
          />
        </div>

        <div className="field">
          <label htmlFor="pax">{t('c.passengers')}</label>
          <input id="pax" readOnly value={paxLabel} aria-describedby="pax-help" style={{ cursor: 'default' }} />
          <span id="pax-help" className="hint">
            {t('c.cabin')}: {t(`c.${s.cabin}`)}
          </span>
        </div>

        <div className="field">
          <label htmlFor="cabin">{t('c.cabin')}</label>
          <select id="cabin" value={s.cabin} onChange={(e) => set({ cabin: e.target.value as SearchState['cabin'] })}>
            <option value="economy">{t('c.economy')}</option>
            <option value="premium">{t('c.premium')}</option>
            <option value="business">{t('c.business')}</option>
          </select>
        </div>
      </div>

      <div className="search-foot">
        <div className="row wrap" style={{ gap: 14, alignItems: 'center' }}>
          {(['adults', 'children', 'infants'] as const).map((k) => (
            <label key={k} className="check" style={{ gap: 6 }}>
              {t(`c.${k}`)}
              <select
                className="inp"
                style={{ width: 66, padding: '5px 8px', fontSize: 13 }}
                value={(s as any)[k]}
                onChange={(e) => {
                  const v = parseInt(e.target.value, 10)
                  set({ [k]: v } as any)
                }}
              >
                {Array.from({ length: k === 'adults' ? 6 : 4 }, (_, i) => (
                  <option key={i} value={i}>
                    {i}
                  </option>
                ))}
              </select>
            </label>
          ))}
          {error && <span className="err">{t('c.from')} ≠ {t('c.to')}</span>}
        </div>
        <div className="search-submit-wrap">
          {!compact && <span className="tiny muted hide-sm">{t('home.marquee2')}</span>}
          <button className="btn btn-primary btn-lg" type="submit">
            {t('c.search')}
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9">
              <circle cx="11" cy="11" r="7" />
              <path d="M16.5 16.5 21 21" />
            </svg>
          </button>
        </div>
      </div>
    </form>
  )
}
