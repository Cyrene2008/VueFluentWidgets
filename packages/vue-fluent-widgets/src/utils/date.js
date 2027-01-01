// Calendar arithmetic uses UTC fields only. "Today" comes from the local clock;
// a date-only model must never shift a day when the time zone or DST changes.
export function dateAt(year, month = 1, day = 1) {
  const date = new Date(0)
  date.setUTCFullYear(year, month - 1, day)
  return date
}

export function today() {
  const now = new Date()
  return dateAt(now.getFullYear(), now.getMonth() + 1, now.getDate())
}

export function iso(date) {
  return date.toISOString().split('T')[0]
}

export function parseDate(value) {
  if (typeof value !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(value) || value.startsWith('0000')) return null
  const date = dateAt(...value.split('-').map(Number))
  return iso(date) === value ? date : null
}

export function dateRange(min, max, model, now = today()) {
  const lower = parseDate(min)
  const upper = parseDate(max)
  // Keep a century of navigation on each open side, even for historical dates.
  let first = Math.min(now.getUTCFullYear(), (upper || now).getUTCFullYear())
  let last = Math.max(now.getUTCFullYear(), (lower || now).getUTCFullYear())
  for (const value of Array.isArray(model) ? model : [model]) {
    const date = parseDate(value)
    if (!date || (lower && date < lower) || (upper && date > upper)) continue
    first = Math.min(first, date.getUTCFullYear())
    last = Math.max(last, date.getUTCFullYear())
  }
  const start = lower || dateAt(Math.max(1, first - 100))
  const end = upper || dateAt(Math.min(9999, last + 100), 12, 31)
  return { start, end, empty: start > end }
}

export function availableDate(value, { start, end }) {
  const date = parseDate(value)
  return date && date >= start && date <= end ? date : null
}

export function availableDates(model, bounds, mode) {
  const dates = Array.isArray(model) ? model : [model]
  const valid = dates.filter(value => availableDate(value, bounds))
  // A parent can change modes before replacing the bound array.
  if (mode === 'single') return valid.slice(-1)
  // A completed range with one invalid endpoint is not a new pending selection.
  if (mode === 'range' && (dates.length > 2 || valid.length !== dates.length)) return []
  return valid
}

export function clamp(date, { start, end }) {
  return date < start ? start : date > end ? end : date
}

// Month and year changes preserve the day when possible (Jan 31 → Feb 28/29).
export function changeMonth(date, year, month) {
  const last = dateAt(year, month + 1, 0).getUTCDate()
  return dateAt(year, month, Math.min(last, date.getUTCDate()))
}

export function fieldLimits(date, { start, end }) {
  const year = date.getUTCFullYear()
  const month = date.getUTCMonth() + 1
  const firstYear = start.getUTCFullYear() === year
  const lastYear = end.getUTCFullYear() === year
  return {
    year: [start.getUTCFullYear(), end.getUTCFullYear()],
    month: [firstYear ? start.getUTCMonth() + 1 : 1, lastYear ? end.getUTCMonth() + 1 : 12],
    day: [
      firstYear && start.getUTCMonth() + 1 === month ? start.getUTCDate() : 1,
      lastYear && end.getUTCMonth() + 1 === month ? end.getUTCDate() : dateAt(year, month + 1, 0).getUTCDate()
    ]
  }
}

export function selectDates(mode, dates, value) {
  if (mode === 'multiple') return dates.includes(value) ? dates.filter(d => d !== value) : [...dates, value]
  if (mode === 'range') return dates.length === 1 ? [dates[0], value].sort() : [value]
  return dates.includes(value) ? '' : value
}
