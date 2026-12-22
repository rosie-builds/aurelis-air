import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { useI18n } from '../i18n'
import { TIERS, nextTier, tierFor } from '../lib/engine'
import { TIER_BENEFITS, TIER_NOTES } from '../data/content'
import { Reveal } from '../components/Reveal'

type Profile = { joined: boolean; miles: number; qualifying: number }
const KEY = 'aurelis.profile'

export default function Loyalty() {
  const { t, L } = useI18n()
  const [profile, setProfile] = useState<Profile>({ joined: false, miles: 0, qualifying: 0 })

  useEffect(() => {
    try {
      const raw = localStorage.getItem(KEY)
      if (raw) setProfile(JSON.parse(raw))
    } catch {}
  }, [])

  const save = (p: Profile) => {
    setProfile(p)
    try {
      localStorage.setItem(KEY, JSON.stringify(p))
    } catch {}
  }

  const tier = tierFor(profile.qualifying)
  const next = nextTier(profile.qualifying)
  const progress = next ? Math.min(100, Math.round((profile.qualifying / next.threshold) * 100)) : 100

  return (
    <div className="page">
      <div className="hero-page with-img">
        <div className="hero-media">
          <img src="/img/loyalty-card.webp" alt="" aria-hidden="true" style={{ objectPosition: 'center 40%' }} />
        </div>
        <div className="hero-scrim" />
        <div className="container">
          <div className="crumbs">
            <Link to="/">{t('brand.name')}</Link> <span>/</span> <span>{t('loy.title')}</span>
          </div>
          <h1 className="h2" style={{ color: '#f7f6f2' }}>{t('loy.title')}</h1>
          <p className="lede" style={{ color: 'rgba(247,246,242,0.84)', marginTop: 12 }}>{t('loy.sub')}</p>
        </div>
      </div>

      <div className="container" style={{ padding: '36px 0 90px' }}>
        <div className="grid" style={{ gridTemplateColumns: '1fr 1.1fr', gap: 26, alignItems: 'start' }}>
          <div className="card pad" style={{ background: 'linear-gradient(150deg, #0c1b33, #142c50)', color: '#f7f6f2', border: 0 }}>
            <div className="row between">
              <span className="eyebrow" style={{ color: 'rgba(247,246,242,0.6)' }}>AURELIS MILES</span>
              <span style={{ fontSize: 12, letterSpacing: '0.16em' }}>AU</span>
            </div>
            <div style={{ fontFamily: 'var(--display)', fontSize: 40, marginTop: 22 }}>
              {profile.joined ? L(tier.name) : '—'}
            </div>
            <div style={{ fontSize: 12.5, opacity: 0.7 }}>{t('loy.yourTier')}</div>

            <div style={{ marginTop: 26 }}>
              <div className="row between tiny" style={{ opacity: 0.8 }}>
                <span>{t('loy.qualifying')}</span>
                <span>{profile.qualifying.toLocaleString('en-US')}</span>
              </div>
              <div style={{ height: 6, borderRadius: 99, background: 'rgba(247,246,242,0.18)', marginTop: 8, overflow: 'hidden' }}>
                <div style={{ width: `${progress}%`, height: '100%', background: '#f0c98a', transition: 'width 0.6s cubic-bezier(0.22,1,0.36,1)' }} />
              </div>
              <div className="tiny" style={{ marginTop: 8, opacity: 0.72 }}>
                {next ? `${(next.threshold - profile.qualifying).toLocaleString('en-US')} ${t('loy.next')} ${L(next.name)}` : t('loy.topTier')}
              </div>
            </div>

            <div className="row between" style={{ marginTop: 28 }}>
              <div>
                <div className="tiny" style={{ opacity: 0.6 }}>{t('loy.balance')}</div>
                <div style={{ fontSize: 20, fontWeight: 800 }}>{profile.miles.toLocaleString('en-US')}</div>
              </div>
              <span className="tag" style={{ background: 'rgba(240,201,138,0.16)', color: '#f0c98a' }}>{t('c.demo')}</span>
            </div>
          </div>

          <div className="card pad">
            <h2 className="h3">{t('loy.earn')}</h2>
            <ul className="stack" style={{ gap: 8, marginTop: 12, paddingInlineStart: 18 }}>
              <li className="muted" style={{ fontSize: 14 }}>{t('loy.earn1')}</li>
              <li className="muted" style={{ fontSize: 14 }}>{t('loy.earn2')}</li>
              <li className="muted" style={{ fontSize: 14 }}>{t('loy.earn3')}</li>
            </ul>
            <p className="tiny muted" style={{ marginTop: 14 }}>{t('loy.joinNote')}</p>
            <div className="row wrap" style={{ gap: 10, marginTop: 16 }}>
              {!profile.joined ? (
                <button className="btn btn-primary" onClick={() => save({ joined: true, miles: 3200, qualifying: 3200 })}>
                  {t('loy.join')}
                </button>
              ) : (
                <>
                  <button
                    className="btn btn-primary"
                    onClick={() => save({ joined: true, miles: profile.miles + 2400, qualifying: profile.qualifying + 2400 })}
                  >
                    {t('loy.addMiles')}
                  </button>
                  <button className="btn btn-ghost" onClick={() => save({ joined: false, miles: 0, qualifying: 0 })}>
                    {t('loy.leave')}
                  </button>
                </>
              )}
            </div>
          </div>
        </div>

        <div className="section-head" style={{ marginTop: 64 }}>
          <h2 className="h2" style={{ fontSize: 32 }}>{t('loy.tiers')}</h2>
        </div>
        <div className="grid g4">
          {TIERS.map((tr, i) => {
            const active = profile.joined && tr.id === tier.id
            return (
              <Reveal key={tr.id} delay={i * 0.06}>
                <div className="card pad" style={{ height: '100%', borderColor: active ? 'var(--gold)' : undefined }}>
                  <div className="row between">
                    <span className="eyebrow">{tr.threshold.toLocaleString('en-US')} {t('loy.qualifying').toLowerCase()}</span>
                    {active && <span className="tag gold">{t('loy.yourTier')}</span>}
                  </div>
                  <h3 className="h3" style={{ marginTop: 10 }}>{L(tr.name)}</h3>
                  <p className="muted" style={{ fontSize: 13.5, marginTop: 8 }}>{L(TIER_NOTES[tr.id])}</p>
                </div>
              </Reveal>
            )
          })}
        </div>

        <div className="section-head" style={{ marginTop: 56 }}>
          <h2 className="h2" style={{ fontSize: 32 }}>{t('loy.benefits')}</h2>
        </div>
        <div className="table-wrap">
          <table className="table">
            <thead>
              <tr>
                <th>{t('loy.benefits')}</th>
                {TIERS.map((tr) => (
                  <th key={tr.id} style={{ textAlign: 'center' }}>{L(tr.name)}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {TIER_BENEFITS.map((row) => (
                <tr key={row.benefit}>
                  <td>{t(row.benefit)}</td>
                  {row.tiers.map((has, i) => (
                    <td key={i} style={{ textAlign: 'center', color: has ? 'var(--good)' : 'var(--muted-2)' }}>
                      {has ? '✓' : '—'}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}
