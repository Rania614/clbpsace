const shortDate = new Intl.DateTimeFormat('en-US', { month: 'short', day: 'numeric' })

export function startOfDay(date: Date) {
  const copy = new Date(date)
  copy.setHours(0, 0, 0, 0)
  return copy
}

export function parseDate(value: string | null | undefined) {
  if (!value) return null
  const date = new Date(value.length === 10 ? `${value}T00:00:00` : value)
  return Number.isNaN(date.getTime()) ? null : date
}

export function isToday(date: Date) {
  return startOfDay(date).getTime() === startOfDay(new Date()).getTime()
}

/** "Today", or a short date such as "Dec 18". */
export function formatDayLabel(value: string | null | undefined) {
  const date = parseDate(value)
  if (!date) return ''
  return isToday(date) ? 'Today' : shortDate.format(date)
}

/** Time of day for today, otherwise a short date. */
export function formatTimestamp(value: string | null | undefined) {
  const date = parseDate(value)
  if (!date) return ''
  return isToday(date) ? formatTime(value) : shortDate.format(date)
}

const longDate = new Intl.DateTimeFormat('en-US', {
  month: 'short',
  day: 'numeric',
  year: 'numeric',
})

/** "Today", "Yesterday" or "Nov 12, 2026" — for grouping messages by day. */
export function formatDayHeading(value: string) {
  const date = parseDate(value)
  if (!date) return ''
  const days = Math.round(
    (startOfDay(new Date()).getTime() - startOfDay(date).getTime()) / 86_400_000,
  )
  if (days === 0) return 'Today'
  if (days === 1) return 'Yesterday'
  return longDate.format(date)
}

export function formatShortDate(value: string | null | undefined) {
  const date = parseDate(value)
  return date ? shortDate.format(date) : '—'
}

const relativeTime = new Intl.RelativeTimeFormat('en', { numeric: 'auto' })

const timeUnits: [Intl.RelativeTimeFormatUnit, number][] = [
  ['year', 365 * 24 * 3600],
  ['month', 30 * 24 * 3600],
  ['week', 7 * 24 * 3600],
  ['day', 24 * 3600],
  ['hour', 3600],
  ['minute', 60],
]

/** "3 hours ago", "yesterday", "just now". */
export function formatRelative(value: string | null | undefined) {
  const date = parseDate(value)
  if (!date) return ''

  const seconds = Math.round((date.getTime() - Date.now()) / 1000)
  const match = timeUnits.find(([, unitSeconds]) => Math.abs(seconds) >= unitSeconds)
  if (!match) return 'just now'

  const [unit, unitSeconds] = match
  return relativeTime.format(Math.round(seconds / unitSeconds), unit)
}

export function formatDueLabel(value: string | null | undefined) {
  const date = parseDate(value)
  if (!date) return 'No due date'
  return isToday(date) ? 'due today' : `due ${shortDate.format(date)}`
}

/** Accepts "14:00:00", "14:00" or a full ISO timestamp and returns "14:00". */
export function formatTime(value: string | null | undefined) {
  if (!value) return ''
  if (/^\d{2}:\d{2}/.test(value)) return value.slice(0, 5)

  const date = parseDate(value)
  if (!date) return ''
  return date.toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit' })
}

export function formatCompact(value: number) {
  return new Intl.NumberFormat('en-US', { notation: 'compact' }).format(value).toLowerCase()
}
