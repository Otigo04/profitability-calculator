// Interne Basiswährung ist TRY. Jeder eingegebene Betrag trägt seine eigene
// Währung und wird über den Kurs nach TRY normalisiert. Erst beim Formatieren
// wird in die Anzeigewährung zurückgerechnet.

export const TRY = 'TRY'
export const EUR = 'EUR'

/** Zahl aus einem Eingabefeld; alles Ungültige wird zu 0 statt zu NaN. */
export function num(value) {
  if (typeof value === 'number') return Number.isFinite(value) ? value : 0
  if (typeof value !== 'string') return 0
  const parsed = Number(value.replace(',', '.').trim())
  return Number.isFinite(parsed) ? parsed : 0
}

/** Kurs: 1 EUR = rate TRY. Ein unbrauchbarer Kurs würde sonst alles auf 0 oder Infinity ziehen. */
function safeRate(rate) {
  const r = num(rate)
  return r > 0 ? r : 1
}

export function toTRY(amount, currency, rate) {
  const a = num(amount)
  return currency === EUR ? a * safeRate(rate) : a
}

export function fromTRY(amountTRY, currency, rate) {
  const a = num(amountTRY)
  return currency === EUR ? a / safeRate(rate) : a
}

const formatters = new Map()

function formatter(currency, decimals) {
  const key = `${currency}:${decimals}`
  let f = formatters.get(key)
  if (!f) {
    f = new Intl.NumberFormat(currency === EUR ? 'de-DE' : 'tr-TR', {
      style: 'currency',
      currency,
      minimumFractionDigits: decimals,
      maximumFractionDigits: decimals,
    })
    formatters.set(key, f)
  }
  return f
}

/** Betrag (in TRY) in der Anzeigewährung formatieren. */
export function formatMoney(amountTRY, display, rate, { decimals = 0 } = {}) {
  return formatter(display, decimals).format(fromTRY(amountTRY, display, rate))
}

export function formatNumber(value, { decimals = 0 } = {}) {
  return new Intl.NumberFormat('de-DE', {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  }).format(num(value))
}

export function formatPercent(ratio, { decimals = 0 } = {}) {
  return new Intl.NumberFormat('de-DE', {
    style: 'percent',
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  }).format(num(ratio))
}
