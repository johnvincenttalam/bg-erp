// Locale-aware formatters reused across views.
// Single source of truth for number/date display.

const PHP = new Intl.NumberFormat('en-PH', {
  style: 'currency',
  currency: 'PHP',
  maximumFractionDigits: 0
})

const COMPACT = new Intl.NumberFormat('en-PH', {
  notation: 'compact',
  maximumFractionDigits: 1
})

const NUMBER = new Intl.NumberFormat('en-PH')

export function formatCurrency(amount) {
  if (amount == null || Number.isNaN(amount)) return '—'
  return PHP.format(amount)
}

/** Compact peso for KPI cards, e.g. "₱12.5M" */
export function formatCurrencyCompact(amount) {
  if (amount == null || Number.isNaN(amount)) return '—'
  return '₱' + COMPACT.format(amount)
}

export function formatNumber(value) {
  if (value == null || Number.isNaN(value)) return '—'
  return NUMBER.format(value)
}

export function formatPercent(value, fractionDigits = 0) {
  if (value == null || Number.isNaN(value)) return '—'
  return `${value.toFixed(fractionDigits)}%`
}

export function formatDate(iso, opts = { year: 'numeric', month: 'short', day: 'numeric' }) {
  if (!iso) return '—'
  const d = new Date(iso)
  if (Number.isNaN(d.getTime())) return iso
  return d.toLocaleDateString('en-PH', opts)
}

export function formatLongDate(iso) {
  return formatDate(iso, { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })
}

export function timeOfDayGreeting(date = new Date()) {
  const h = date.getHours()
  if (h < 12) return 'Good morning'
  if (h < 18) return 'Good afternoon'
  return 'Good evening'
}
