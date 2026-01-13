import { useEffect, useState } from 'react'

/** Live conditions at the Billing take-off, from Open-Meteo. No key, no cookies, no tracking. */

export const BILLING = { lat: 32.0596, lon: 76.7443, elevation: 2430 } as const
const ENDPOINT = 'https://api.open-meteo.com/v1/forecast'
const CACHE_KEY = 'bir.weather.v1'
const FRESH_MS = 15 * 60 * 1000
const TIMEOUT_MS = 9000

export interface HourReading {
  /** Local time in Bir, ISO without zone: 2026-10-14T09:00 */
  time: string
  temperature: number
  rainChance: number
  rain: number
  cloud: number
  code: number
  wind: number
  gust: number
  from: number
  isDay: boolean
}

export interface DayReading {
  date: string
  code: number
  high: number
  low: number
  rainChance: number
  rain: number
  windMax: number
  sunrise: string
  sunset: string
}

export interface Weather {
  fetchedAt: number
  now: Omit<HourReading, 'rainChance'>
  hours: HourReading[]
  days: DayReading[]
}

export type WeatherState = { status: 'loading' | 'failed'; weather: null } | { status: 'ready'; weather: Weather }

const NOW_FIELDS = ['temperature_2m', 'precipitation', 'cloud_cover', 'weather_code', 'wind_speed_10m', 'wind_gusts_10m', 'wind_direction_10m', 'is_day']
const DAY_FIELDS = ['weather_code', 'temperature_2m_max', 'temperature_2m_min', 'precipitation_probability_max', 'precipitation_sum', 'wind_speed_10m_max', 'sunrise', 'sunset']

type Series = Record<string, (number | string | null)[]>
interface ApiReply {
  current: Record<string, number | string>
  hourly: Series
  daily: Series
}

function isApiReply(value: unknown): value is ApiReply {
  if (typeof value !== 'object' || value === null) return false
  return ['current', 'hourly', 'daily'].every(key => typeof (value as Record<string, unknown>)[key] === 'object')
}

const num = (value: number | string | null | undefined) => (typeof value === 'number' ? value : 0)
const str = (value: number | string | null | undefined) => (typeof value === 'string' ? value : '')

function requestUrl(): string {
  const query = new URLSearchParams({
    latitude: String(BILLING.lat),
    longitude: String(BILLING.lon),
    elevation: String(BILLING.elevation),
    current: NOW_FIELDS.join(','),
    hourly: [...NOW_FIELDS, 'precipitation_probability'].join(','),
    daily: DAY_FIELDS.join(','),
    timezone: 'Asia/Kolkata',
    forecast_days: '7',
  })
  return `${ENDPOINT}?${query}`
}

function parse(reply: ApiReply): Weather {
  const { current: c, hourly: h, daily: d } = reply
  return {
    fetchedAt: Date.now(),
    now: {
      time: str(c.time),
      temperature: num(c.temperature_2m),
      rain: num(c.precipitation),
      cloud: num(c.cloud_cover),
      code: num(c.weather_code),
      wind: num(c.wind_speed_10m),
      gust: num(c.wind_gusts_10m),
      from: num(c.wind_direction_10m),
      isDay: num(c.is_day) === 1,
    },
    hours: h.time.map((time, i) => ({
      time: str(time),
      temperature: num(h.temperature_2m[i]),
      rainChance: num(h.precipitation_probability[i]),
      rain: num(h.precipitation[i]),
      cloud: num(h.cloud_cover[i]),
      code: num(h.weather_code[i]),
      wind: num(h.wind_speed_10m[i]),
      gust: num(h.wind_gusts_10m[i]),
      from: num(h.wind_direction_10m[i]),
      isDay: num(h.is_day[i]) === 1,
    })),
    days: d.time.map((date, i) => ({
      date: str(date),
      code: num(d.weather_code[i]),
      high: num(d.temperature_2m_max[i]),
      low: num(d.temperature_2m_min[i]),
      rainChance: num(d.precipitation_probability_max[i]),
      rain: num(d.precipitation_sum[i]),
      windMax: num(d.wind_speed_10m_max[i]),
      sunrise: str(d.sunrise[i]),
      sunset: str(d.sunset[i]),
    })),
  }
}

function readCache(): Weather | null {
  try {
    const raw = sessionStorage.getItem(CACHE_KEY)
    if (!raw) return null
    const saved = JSON.parse(raw) as Weather
    return Date.now() - saved.fetchedAt < FRESH_MS ? saved : null
  } catch {
    // Private browsing or a half-written entry: just ask again.
    return null
  }
}

function writeCache(weather: Weather): void {
  try {
    sessionStorage.setItem(CACHE_KEY, JSON.stringify(weather))
  } catch {
    // Storage is full or blocked. The page works without it.
  }
}

let inFlight: Promise<Weather> | null = null

async function load(): Promise<Weather> {
  const cached = readCache()
  if (cached) return cached
  const response = await fetch(requestUrl(), { signal: AbortSignal.timeout(TIMEOUT_MS) })
  if (!response.ok) throw new Error(`Open-Meteo answered ${response.status}`)
  const reply: unknown = await response.json()
  if (!isApiReply(reply)) throw new Error('Open-Meteo sent something unexpected')
  const weather = parse(reply)
  writeCache(weather)
  return weather
}

const RETRY_AFTER_MS = [5_000, 20_000] as const

/** Every caller shares one request. A failed one is tried twice more, politely. */
export function useWeather(): WeatherState {
  const [state, setState] = useState<WeatherState>(() => {
    const cached = readCache()
    return cached ? { status: 'ready', weather: cached } : { status: 'loading', weather: null }
  })
  const [attempt, setAttempt] = useState(0)
  const ready = state.status === 'ready'

  useEffect(() => {
    if (ready) return
    let live = true
    let timer = 0
    inFlight ??= load().finally(() => {
      inFlight = null
    })
    inFlight.then(
      weather => live && setState({ status: 'ready', weather }),
      () => {
        if (!live) return
        setState({ status: 'failed', weather: null })
        if (attempt < RETRY_AFTER_MS.length) timer = window.setTimeout(() => setAttempt(attempt + 1), RETRY_AFTER_MS[attempt])
      },
    )
    return () => {
      live = false
      window.clearTimeout(timer)
    }
  }, [ready, attempt])

  return state
}
