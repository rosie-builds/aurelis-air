import { useState } from 'react'
import { Link } from 'react-router-dom'
import { useI18n } from '../i18n'
import { StatusResult, flightStatus, todayISO } from '../lib/engine'
import { airportByCode } from '../data/airports'

export default function Status() {
  const { t, L } = useI18n()
  const [num, setNum] = useState('AU 214')
  const [date, setDate] = useState(todayISO())
  const [result, setResult] = useState<StatusResult | null>(null)
  const [error, setError] = useState('')

  const check = (e: React.FormEvent) => {
    e.preventDefault()
    const r = flightStatus(num, date)
    if (!r) {
      setError(t('st.notFound'))
      setResult(null)
      return
    }
    setError('')
    setResult(r)
  }

  const tone = (s: string) =>
    s === 'delayed' ? 'warn' : s === 'landed' || s === 'on-time' ? 'good' : 'blue'

  return (
    <div className="page">
      <div className="hero-page">
        <div className="container">
          <div className="crumbs">
            <Link to="/">{t('brand.name')}</Link> <span>/</span> <span>{t('nav.status')}</span>
          </div>
          <h1 className="h2">{t('st.title')}</h1>
          <p className="lede" style={{ marginTop: 10 }}>{t('st.sub')}</p>
        </div>
      </div>

      <div className="container" style={{ padding: '34px 0 90px', maxWidth: 860 }}>
        <form className="card pad" onSubmit={check}>
          <div className="form-grid">
            <div>
              <label className="lbl" htmlFor="fn">{t('st.flightNo')}</label>
              <input id="fn" className="inp" value={num} onChange={(e) => setNum(e.target.value)} placeholder="AU 123" />
            </div>
            <div>
              <label className="lbl" htmlFor="fd">{t('c.date')}</label>
              <input id="fd" className="inp" type="date" value={date} onChange={(e) => setDate(e.target.value)} />
            </div>
          </div>
          {error && <div className="err" style={{ marginTop: 10 }}>{error}</div>}
          <button className="btn btn-primary" style={{ marginTop: 16 }} type="submit">{t('st.check')}</button>
        </form>

        {result && (
          <div className="card pad" style={{ marginTop: 22 }}>
            <div className="row between wrap" style={{ gap: 14 }}>
              <div>
                <div className="eyebrow">{result.number} · {result.date}</div>
                <div style={{ fontSize: 26, fontWeight: 800, marginTop: 6 }}>
                  {result.from} <span className="muted">→</span> {result.to}
                </div>
                <div className="tiny muted">
                  {L(airportByCode(result.from)!.city)} → {L(airportByCode(result.to)!.city)} · {result.aircraft}
                </div>
              </div>
              <span className={`tag ${tone(result.state)}`}>
                {t(`st.${result.state}`)}
                {result.delayMin > 0 && result.state === 'delayed' ? ` · ${result.delayMin} min` : ''}
              </span>
            </div>

            <div className="divider" />

            <div className="grid g4" style={{ gap: 16 }}>
              <div>
                <div className="bp-k">{t('c.depart')}</div>
                <div className="bp-v">{result.depart}</div>
              </div>
              <div>
                <div className="bp-k">{t('c.arrive')}</div>
                <div className="bp-v">{result.arrive}</div>
              </div>
              <div>
                <div className="bp-k">{t('ci.gate')}</div>
                <div className="bp-v">{result.gate}</div>
              </div>
              <div>
                <div className="bp-k">{t('c.terminal')}</div>
                <div className="bp-v">{result.terminal}</div>
              </div>
              <div>
                <div className="bp-k">{t('st.belt')}</div>
                <div className="bp-v">{result.belt}</div>
              </div>
            </div>

            <p className="tiny muted" style={{ marginTop: 18 }}>{t('st.updates')}</p>
          </div>
        )}
      </div>
    </div>
  )
}
