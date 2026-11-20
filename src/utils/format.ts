import type { DateRange, ISODate } from '../types'

const DAY_MS = 24 * 60 * 60 * 1000

const dateFormatter = new Intl.DateTimeFormat('uk-UA', {
  day: '2-digit',
  month: '2-digit',
  year: 'numeric',
})

const dateTimeFormatter = new Intl.DateTimeFormat('uk-UA', {
  day: '2-digit',
  month: '2-digit',
  year: 'numeric',
  hour: '2-digit',
  minute: '2-digit',
})

const moneyFormatter = new Intl.NumberFormat('uk-UA', {
  style: 'currency',
  currency: 'UAH',
  maximumFractionDigits: 2,
})

const numberFormatter = new Intl.NumberFormat('uk-UA', { maximumFractionDigits: 1 })

const EMPTY = '—'

/** Parses `YYYY-MM-DD` as a local date (not UTC) to avoid off-by-one days. */
function parseDate(value: string): Date {
  if (/^\d{4}-\d{2}-\d{2}$/.test(value)) {
    const [y, m, d] = value.split('-').map(Number)
    return new Date(y, m - 1, d)
  }
  return new Date(value)
}

export function formatDate(value: string | null | undefined): string {
  if (!value) return EMPTY
  const date = parseDate(value)
  return Number.isNaN(date.getTime()) ? value : dateFormatter.format(date)
}

export function formatDateTime(value: string | null | undefined): string {
  if (!value) return EMPTY
  const date = new Date(value)
  return Number.isNaN(date.getTime()) ? value : dateTimeFormatter.format(date)
}

export function formatMoney(value: number | null | undefined): string {
  return value == null ? EMPTY : moneyFormatter.format(value)
}

export function formatNumber(value: number | null | undefined): string {
  return value == null ? EMPTY : numberFormatter.format(value)
}

export function formatKm(value: number | null | undefined): string {
  return value == null ? EMPTY : `${numberFormatter.format(value)} км`
}

export function formatPercent(value: number | null | undefined): string {
  return value == null ? EMPTY : `${numberFormatter.format(value)}%`
}

export function formatVehicle(
  vehicle: { make: string; model: string; license_plate: string } | null | undefined,
): string {
  return vehicle ? `${vehicle.make} ${vehicle.model} (${vehicle.license_plate})` : EMPTY
}

/* ---------- Date helpers ---------- */

function pad(n: number): string {
  return String(n).padStart(2, '0')
}

/** Local date → `YYYY-MM-DD`. */
export function toISODate(date: Date): ISODate {
  return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}`
}

/** Local date → `YYYY-MM-DDTHH:MM` (value for `<input type="datetime-local">`). */
export function toDateTimeInput(date: Date): string {
  return `${toISODate(date)}T${pad(date.getHours())}:${pad(date.getMinutes())}`
}

/** `<input type="datetime-local">` value → ISO datetime with seconds. */
export function fromDateTimeInput(value: string): string {
  return value.length === 16 ? `${value}:00` : value
}

export function todayISO(): ISODate {
  return toISODate(new Date())
}

/** Default report period: last 30 days including today. */
export function lastNDaysRange(days = 30): Required<DateRange> {
  const to = new Date()
  const from = new Date(to.getTime() - (days - 1) * DAY_MS)
  return { date_from: toISODate(from), date_to: toISODate(to) }
}

/** Whole days from today until the given date (negative if in the past). */
export function daysUntil(value: string | null | undefined): number | null {
  if (!value) return null
  const target = parseDate(value)
  const today = parseDate(todayISO())
  return Math.round((target.getTime() - today.getTime()) / DAY_MS)
}
