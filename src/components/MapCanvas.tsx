import { useMemo, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { AIRPORTS, airportByCode, HUBS } from '../data/airports'
import { WORLD_H, WORLD_PATH, WORLD_W, project } from '../data/world'
import { useI18n } from '../i18n'
import { distanceKm, durationMinutes, fmtDuration } from '../lib/engine'

export type Route = { from: string; to: string; km: number }

export function buildRoutes(): Route[] {
  const out: Route[] = []
  const cai = airportByCode('CAI')!
  const lis = airportByCode('LIS')!
  out.push({ from: 'CAI', to: 'LIS', km: distanceKm(cai, lis) })
  for (const a of AIRPORTS) {
    if (a.hub) continue
    const near = distanceKm(cai, a) <= distanceKm(lis, a) ? cai : lis
    out.push({ from: near.code, to: a.code, km: distanceKm(near, a) })
  }
  return out
}

export const ROUTES = buildRoutes()

export default function MapCanvas({
  region,
  height = 420,
  showLabels = true,
}: {
  region?: string
  height?: number
  showLabels?: boolean
}) {
  const { L, t } = useI18n()
  const nav = useNavigate()
  const [hover, setHover] = useState<string | null>(null)

  const routes = useMemo(() => (region && region !== 'all' ? ROUTES.filter((r) => airportByCode(r.to)?.region === region || airportByCode(r.from)?.region === region) : ROUTES), [region])

  const arcs = routes.map((r) => {
    const a = airportByCode(r.from)!
    const b = airportByCode(r.to)!
    const p1 = project(a.lat, a.lon)
    const p2 = project(b.lat, b.lon)
    const mx = (p1.x + p2.x) / 2
    const my = (p1.y + p2.y) / 2
    const dx = p2.x - p1.x
    const dy = p2.y - p1.y
    const len = Math.hypot(dx, dy)
    const lift = Math.min(90, len * 0.28)
    const cx = mx
    const cy = my - lift
    return { d: `M${p1.x},${p1.y} Q${cx},${cy} ${p2.x},${p2.y}`, r, p1, p2 }
  })

  const visibleAirports = AIRPORTS.filter((a) => (region && region !== 'all' ? a.region === region : true))

  // Greedy label declutter: hubs first, then skip any label that would collide.
  const labelled = new Set<string>()
  if (showLabels) {
    const boxes: { x1: number; y1: number; x2: number; y2: number }[] = []
    const ordered = [...visibleAirports].sort((a, b) => (b.hub ? 1 : 0) - (a.hub ? 1 : 0))
    for (const a of ordered) {
      const p = project(a.lat, a.lon)
      const w = L(a.city).length * 5.6 + 6
      const box = { x1: p.x + 4, y1: p.y - 5.5, x2: p.x + 4 + w, y2: p.y + 5.5 }
      if (boxes.some((b) => !(box.x2 < b.x1 || box.x1 > b.x2 || box.y2 < b.y1 || box.y1 > b.y2))) continue
      boxes.push(box)
      labelled.add(a.code)
    }
  }

  return (
    <div className="map-wrap">
      <svg className="map-svg" viewBox={`0 0 ${WORLD_W} ${WORLD_H}`} style={{ maxHeight: height }} role="img" aria-label={t('map.title')}>
        <defs>
          <linearGradient id="arcGrad" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#f0c98a" stopOpacity="0.15" />
            <stop offset="50%" stopColor="#f0c98a" stopOpacity="0.95" />
            <stop offset="100%" stopColor="#9fc3ff" stopOpacity="0.5" />
          </linearGradient>
          <radialGradient id="glow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#f0c98a" stopOpacity="0.35" />
            <stop offset="100%" stopColor="#f0c98a" stopOpacity="0" />
          </radialGradient>
        </defs>

        <path className="map-land" d={WORLD_PATH} />

        {arcs.map((a, i) => (
          <path
            key={`${a.r.from}-${a.r.to}`}
            className="map-arc"
            d={a.d}
            style={{
              strokeDasharray: 400,
              strokeDashoffset: 400,
              animation: `draw 1.6s cubic-bezier(0.22,1,0.36,1) ${0.2 + i * 0.045}s forwards`,
              opacity: hover && hover !== a.r.to && hover !== a.r.from ? 0.25 : 1,
            }}
          />
        ))}

        {visibleAirports.map((a) => {
          const p = project(a.lat, a.lon)
          const isHub = !!a.hub
          return (
            <g
              key={a.code}
              className="map-city"
              onMouseEnter={() => setHover(a.code)}
              onMouseLeave={() => setHover(null)}
              onClick={() => nav(`/destinations/${a.countrySlug}`)}
              role="link"
              aria-label={`${L(a.city)} (${a.code})`}
            >
              {isHub && <circle cx={p.x} cy={p.y} r={12} fill="url(#glow)" />}
              <circle cx={p.x} cy={p.y} r={isHub ? 3.2 : 2} className={isHub ? 'map-hub' : 'map-dot'} />
              {showLabels && (labelled.has(a.code) || hover === a.code) && (
                <text className="map-label" x={p.x + 5} y={p.y + 2.6} style={{ opacity: hover === a.code ? 1 : isHub ? 0.95 : 0.62 }}>
                  {L(a.city)}
                </text>
              )}
            </g>
          )
        })}
      </svg>

      <div className="map-legend">
        <span className="row" style={{ gap: 7 }}>
          <span style={{ width: 8, height: 8, borderRadius: 9, background: '#fff', display: 'inline-block' }} />
          {t('map.hubs')}: {HUBS.map((h) => h.code).join(' · ')}
        </span>
        <span className="row" style={{ gap: 7 }}>
          <span style={{ width: 6, height: 6, borderRadius: 9, background: '#f0c98a', display: 'inline-block' }} />
          {t('map.destinations')}: {AIRPORTS.length - HUBS.length}
        </span>
        <span style={{ marginInlineStart: 'auto' }}>
          {hover
            ? (() => {
                const a = airportByCode(hover)!
                const route = ROUTES.find((r) => r.to === a.code) || ROUTES.find((r) => r.from === a.code)
                return `${L(a.city)} · ${fmtDuration(durationMinutes(route ? route.km : 0))}`
              })()
            : `${ROUTES.length} ${t('map.count')}`}
        </span>
      </div>
      <style>{`@keyframes draw { to { stroke-dashoffset: 0 } }`}</style>
    </div>
  )
}
