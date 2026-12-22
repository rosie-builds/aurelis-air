import { AIRPORTS, airportByCode, Airport } from '../data/airports'

/* ------------------------------------------------------------------ */
/* deterministic helpers                                              */
/* ------------------------------------------------------------------ */
export function hash(str: string): number {
  let h = 2166136261
  for (let i = 0; i < str.length; i++) {
    h ^= str.charCodeAt(i)
    h = Math.imul(h, 16777619)
  }
  return h >>> 0
}
export function rng(seed: string) {
  let s = hash(seed) || 1
  return () => {
    s ^= s << 13; s >>>= 0
    s ^= s >> 17
    s ^= s << 5; s >>>= 0
    return s / 4294967296
  }
}
const pick = <T,>(r: () => number, arr: T[]) => arr[Math.floor(r() * arr.length) % arr.length]

/* ------------------------------------------------------------------ */
/* geography                                                          */
/* ------------------------------------------------------------------ */
export function distanceKm(a: Airport, b: Airport): number {
  const R = 6371
  const toRad = (d: number) => (d * Math.PI) / 180
  const dLat = toRad(b.lat - a.lat)
  const dLon = toRad(b.lon - a.lon)
  const la1 = toRad(a.lat)
  const la2 = toRad(b.lat)
  const h = Math.sin(dLat / 2) ** 2 + Math.cos(la1) * Math.cos(la2) * Math.sin(dLon / 2) ** 2
  return Math.round(2 * R * Math.asin(Math.sqrt(h)))
}

export function durationMinutes(km: number): number {
  const cruise = 790 // km/h block-average including climb and descent
  const minutes = 28 + (km / cruise) * 60
  return Math.round(minutes / 5) * 5
}

export function fmtDuration(min: number): string {
  const h = Math.floor(min / 60)
  const m = min % 60
  if (h === 0) return `${m}m`
  return m === 0 ? `${h}h` : `${h}h ${String(m).padStart(2, '0')}m`
}

/* ------------------------------------------------------------------ */
/* types                                                              */
/* ------------------------------------------------------------------ */
export type Cabin = 'economy' | 'premium' | 'business'
export type Family = 'light' | 'classic' | 'flex'

export type Fare = {
  family: Family
  price: number
  cabinBag: string
  checked: number
  seatChoice: boolean
  changes: string
  refund: string
  miles: number
}

export type Flight = {
  id: string
  number: string
  from: string
  to: string
  depart: string // ISO-ish local "2026-12-24T08:15"
  arrive: string
  duration: number
  aircraft: string
  stops: number
  via?: string
  fares: Fare[]
  seatsLeft: number
}

export const CABIN_MULT: Record<Cabin, number> = { economy: 1, premium: 1.9, business: 3.35 }

const FAMILY_MULT: Record<Family, number> = { light: 1, classic: 1.17, flex: 1.42 }

export const FAMILY_META: Record<Family, { checked: number; seat: boolean; changes: string; refund: string; cabinBag: string; miles: number }> = {
  light: { checked: 0, seat: false, changes: 'Fee applies', refund: 'Not permitted', cabinBag: '1 personal item', miles: 0.5 },
  classic: { checked: 1, seat: true, changes: 'Fee applies', refund: 'Taxes only', cabinBag: '1 cabin bag 8 kg', miles: 1 },
  flex: { checked: 2, seat: true, changes: 'Free', refund: 'Refundable', cabinBag: '1 cabin bag 8 kg + personal item', miles: 1.5 },
}

/* ------------------------------------------------------------------ */
/* fares + schedule                                                   */
/* ------------------------------------------------------------------ */
export function baseFare(km: number, cabin: Cabin, seed: number): number {
  const raw = 46 + km * 0.062
  const jitter = 0.88 + seed * 0.3
  return Math.round((raw * CABIN_MULT[cabin] * jitter) / 5) * 5
}

export function taxesFor(price: number): number {
  return Math.round(price * 0.14 + 26)
}

const AIRCRAFT = [
  { type: 'Aurelis Meridian 330', max: 12000 },
  { type: 'Aurelis Skyline 320', max: 6200 },
  { type: 'Aurelis Horizon 190', max: 3400 },
]

function aircraftFor(km: number) {
  const fits = AIRCRAFT.filter((a) => km <= a.max).sort((a, b) => a.max - b.max)
  return fits[0] ?? AIRCRAFT[0]
}

export function schedule(fromCode: string, toCode: string, date: string): Flight[] {
  const from = airportByCode(fromCode)
  const to = airportByCode(toCode)
  if (!from || !to || from.code === to.code) return []
  const km = distanceKm(from, to)
  const dur = durationMinutes(km)
  const r = rng(`${from.code}-${to.code}-${date}`)
  const count = km < 2500 ? 4 : km < 6000 ? 3 : 2
  const direct = km < 11000
  const aircraft = aircraftFor(km)
  const flights: Flight[] = []
  const usedTimes: number[] = []
  for (let i = 0; i < count; i++) {
    let depMin = Math.floor((6 * 60 + r() * (16 * 60)) / 5) * 5
    let guard = 0
    while (usedTimes.some((t) => Math.abs(t - depMin) < 90) && guard < 20) {
      depMin = Math.floor((6 * 60 + r() * (16 * 60)) / 5) * 5
      guard++
    }
    usedTimes.push(depMin)
    const hh = String(Math.floor(depMin / 60)).padStart(2, '0')
    const mm = String(depMin % 60).padStart(2, '0')
    const layover = 75 + Math.floor(r() * 60)
    const total = direct ? dur : dur + layover
    const arrMin = depMin + total
    const arrHh = String(Math.floor((arrMin % 1440) / 60)).padStart(2, '0')
    const arrMm = String(arrMin % 60).padStart(2, '0')
    const seed = r()
    const cabin: Cabin = 'economy'
    const base = baseFare(km, cabin, seed)
    const fares: Fare[] = (['light', 'classic', 'flex'] as Family[]).map((f) => {
      const m = FAMILY_META[f]
      const price = Math.round((base * FAMILY_MULT[f]) / 5) * 5
      return {
        family: f,
        price,
        cabinBag: m.cabinBag,
        checked: m.checked,
        seatChoice: m.seat,
        changes: m.changes,
        refund: m.refund,
        miles: Math.round(km * 0.6 * m.miles),
      }
    })
    flights.push({
      id: `${from.code}${to.code}${date}${hh}${mm}`,
      number: `AU ${100 + (hash(from.code + to.code + date + i) % 800)}`,
      from: from.code,
      to: to.code,
      depart: `${date}T${hh}:${mm}`,
      arrive: `${date}T${arrHh}:${arrMm}`,
      duration: total,
      aircraft: aircraft.type,
      stops: direct ? 0 : 1,
      via: direct ? undefined : pick(r, AIRPORTS.filter((a) => a.code !== from.code && a.code !== to.code && a.region !== 'Americas')).code,
      fares,
      seatsLeft: 2 + Math.floor(r() * 8),
    })
  }
  return flights.sort((a, b) => a.depart.localeCompare(b.depart))
}

export function fareFor(flight: Flight, cabin: Cabin, family: Family): Fare {
  const f = flight.fares.find((x) => x.family === family)!
  if (cabin === 'economy') return f
  const mult = CABIN_MULT[cabin] / CABIN_MULT.economy
  const price = Math.round((f.price * mult) / 5) * 5
  return {
    ...f,
    price,
    checked: cabin === 'business' ? 2 : f.checked,
    seatChoice: true,
    changes: cabin === 'business' ? 'Free' : f.changes,
    refund: cabin === 'business' ? 'Refundable' : f.refund,
    miles: Math.round(f.miles * (cabin === 'business' ? 2 : 1.4)),
  }
}

/* ------------------------------------------------------------------ */
/* bags + seats                                                       */
/* ------------------------------------------------------------------ */
export function bagPrice(km: number, n: number): number {
  const first = Math.round((24 + km * 0.0035) / 5) * 5
  const second = Math.round((first * 1.35) / 5) * 5
  const third = Math.round((first * 1.7) / 5) * 5
  return [first, second, third][Math.min(n, 3) - 1] ?? third
}

export function seatPrice(kind: 'standard' | 'front' | 'legroom'): number {
  return kind === 'legroom' ? 34 : kind === 'front' ? 19 : 0
}

/* ------------------------------------------------------------------ */
/* booking store                                                      */
/* ------------------------------------------------------------------ */
export type Passenger = { title: string; first: string; last: string; dob: string; type: 'adult' | 'child' | 'infant' }
export type Booking = {
  ref: string
  created: string
  from: string
  to: string
  date: string
  returnDate?: string
  flightNumber: string
  depart: string
  arrive: string
  duration: number
  aircraft: string
  stops: number
  via?: string
  cabin: Cabin
  family: Family
  passengers: Passenger[]
  contact: { email: string; phone: string }
  bags: number
  seats: string[]
  fareTotal: number
  bagTotal: number
  seatTotal: number
  taxes: number
  total: number
  milesEarned: number
  status: 'confirmed'
  checkedIn?: boolean
  gate?: string
  boardingGroup?: string
}

const KEY = 'aurelis.bookings'
const ALPHABET = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789'

export function newReference(): string {
  let s = 'AU'
  const arr = new Uint32Array(5)
  if (typeof crypto !== 'undefined' && crypto.getRandomValues) crypto.getRandomValues(arr)
  for (let i = 0; i < 5; i++) {
    const n = arr[i] || Math.floor(Math.random() * 100000)
    s += ALPHABET[n % ALPHABET.length]
  }
  return s
}

export function loadBookings(): Booking[] {
  try {
    const raw = localStorage.getItem(KEY)
    if (!raw) return []
    const list = JSON.parse(raw)
    return Array.isArray(list) ? list : []
  } catch {
    return []
  }
}
export function saveBooking(b: Booking) {
  const list = loadBookings().filter((x) => x.ref !== b.ref)
  list.unshift(b)
  localStorage.setItem(KEY, JSON.stringify(list.slice(0, 30)))
}
export function findBooking(ref: string, lastName?: string): Booking | undefined {
  const clean = ref.trim().toUpperCase()
  const b = loadBookings().find((x) => x.ref === clean)
  if (!b) return undefined
  if (!lastName) return b
  return b.passengers.some((p) => p.last.trim().toLowerCase() === lastName.trim().toLowerCase()) ? b : undefined
}
export function updateBooking(ref: string, patch: Partial<Booking>) {
  const list = loadBookings()
  const i = list.findIndex((x) => x.ref === ref)
  if (i < 0) return
  list[i] = { ...list[i], ...patch }
  localStorage.setItem(KEY, JSON.stringify(list))
}

/* ------------------------------------------------------------------ */
/* seat map                                                           */
/* ------------------------------------------------------------------ */
export function seatMap(flightNumber: string, date: string) {
  const r = rng(flightNumber + date)
  const rows = 24
  const letters = ['A', 'B', 'C', 'D', 'E', 'F']
  const taken = new Set<string>()
  const total = 40 + Math.floor(r() * 45)
  for (let i = 0; i < total; i++) {
    const row = 1 + Math.floor(r() * rows)
    const letter = letters[Math.floor(r() * letters.length)]
    taken.add(`${row}${letter}`)
  }
  return { rows, letters, taken }
}

/* ------------------------------------------------------------------ */
/* flight status                                                      */
/* ------------------------------------------------------------------ */
export type StatusResult = {
  number: string
  date: string
  from: string
  to: string
  state: 'on-time' | 'boarding' | 'departed' | 'landed' | 'delayed'
  delayMin: number
  gate: string
  terminal: string
  belt: string
  depart: string
  arrive: string
  aircraft: string
}

export function flightStatus(number: string, date: string): StatusResult | null {
  const clean = number.trim().toUpperCase().replace(/\s+/g, ' ')
  const m = clean.match(/^(?:AU)?\s?(\d{3,4})$/)
  if (!m) return null
  const num = `AU ${m[1]}`
  const r = rng(num + date)
  const pairs: [string, string][] = [
    ['CAI', 'LHR'], ['CAI', 'DXB'], ['LIS', 'CDG'], ['CAI', 'JFK'], ['LIS', 'GRU'],
    ['CAI', 'IST'], ['CAI', 'NBO'], ['LIS', 'LHR'], ['CAI', 'ZNZ'], ['LIS', 'JFK'],
    ['CAI', 'BKK'], ['CAI', 'MAD'], ['LIS', 'ATH'], ['CAI', 'CPT'], ['LIS', 'ZRH'],
  ]
  const [from, to] = pairs[hash(num) % pairs.length]
  const km = distanceKm(airportByCode(from)!, airportByCode(to)!)
  const dur = durationMinutes(km)
  const depMin = Math.floor((6 * 60 + r() * 900) / 5) * 5
  const delay = r() < 0.28 ? 15 + Math.floor(r() * 70) : 0
  const states: StatusResult['state'][] = delay > 40 ? ['delayed'] : ['on-time', 'boarding', 'departed', 'landed']
  const state = delay > 40 ? 'delayed' : states[Math.floor(r() * states.length)]
  const fmt = (mins: number) => `${String(Math.floor((mins % 1440) / 60)).padStart(2, '0')}:${String(mins % 60).padStart(2, '0')}`
  return {
    number: num,
    date,
    from,
    to,
    state,
    delayMin: delay,
    gate: `${String.fromCharCode(65 + Math.floor(r() * 6))}${1 + Math.floor(r() * 28)}`,
    terminal: String(1 + Math.floor(r() * 3)),
    belt: String(1 + Math.floor(r() * 9)),
    depart: fmt(depMin + delay),
    arrive: fmt(depMin + delay + dur),
    aircraft: aircraftFor(km).type,
  }
}

/* ------------------------------------------------------------------ */
/* loyalty                                                            */
/* ------------------------------------------------------------------ */
export type Tier = { id: string; name: { en: string; ar: string }; threshold: number }
export const TIERS: Tier[] = [
  { id: 'horizon', name: { en: 'Horizon', ar: 'الأفق' }, threshold: 0 },
  { id: 'meridian', name: { en: 'Meridian', ar: 'خط الزوال' }, threshold: 8000 },
  { id: 'zenith', name: { en: 'Zenith', ar: 'الذروة' }, threshold: 26000 },
  { id: 'apex', name: { en: 'Apex', ar: 'القمة' }, threshold: 60000 },
]

export function tierFor(qualifying: number): Tier {
  let out = TIERS[0]
  for (const t of TIERS) if (qualifying >= t.threshold) out = t
  return out
}
export function nextTier(qualifying: number): Tier | undefined {
  return TIERS.find((t) => t.threshold > qualifying)
}

/* ------------------------------------------------------------------ */
/* misc                                                               */
/* ------------------------------------------------------------------ */
export const money = (n: number) => `$${n.toLocaleString('en-US')}`
export const dateLabel = (iso: string, lang: string) => {
  const d = new Date(iso + (iso.length === 10 ? 'T12:00:00' : ''))
  return d.toLocaleDateString(lang === 'ar' ? 'ar-EG' : 'en-GB', { weekday: 'short', day: 'numeric', month: 'short' })
}
export const todayISO = () => new Date().toISOString().slice(0, 10)
export const addDays = (iso: string, n: number) => {
  const d = new Date(iso + 'T12:00:00')
  d.setDate(d.getDate() + n)
  return d.toISOString().slice(0, 10)
}
