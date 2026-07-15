import { defaultState, uid } from './defaults.js'

const KEY = 'profitrechner.v1'
const LANG_KEY = 'profitrechner.lang'
export const FILE_MARK = 'profitrechner'
export const FILE_VERSION = 2

export function load(lang) {
  try {
    const raw = localStorage.getItem(KEY)
    if (!raw) return defaultState(lang)
    return migrate(JSON.parse(raw), lang)
  } catch {
    return defaultState(lang)
  }
}

export function save(state) {
  try {
    localStorage.setItem(KEY, JSON.stringify(state))
  } catch {
    // Speicher voll oder gesperrt (privates Fenster). Die App rechnet trotzdem weiter.
  }
}

export function clear() {
  try {
    localStorage.removeItem(KEY)
  } catch {
    // s.o.
  }
}

export function loadLang() {
  try {
    return localStorage.getItem(LANG_KEY)
  } catch {
    return null
  }
}

export function saveLang(lang) {
  try {
    localStorage.setItem(LANG_KEY, lang)
  } catch {
    // s.o.
  }
}

/**
 * Hebt ältere Stände auf das aktuelle Modell: fehlende Felder auffüllen, statt
 * undefined durchzureichen. Läuft auch über geladene Dateien.
 */
export function migrate(parsed, lang = 'de') {
  const base = defaultState(lang)
  const state = { ...base, ...parsed, version: FILE_VERSION }

  state.groups = {
    products: parsed?.groups?.products ?? [],
    fixedCosts: parsed?.groups?.fixedCosts ?? [],
    variableCosts: parsed?.groups?.variableCosts ?? [],
    investments: parsed?.groups?.investments ?? [],
  }

  state.products = (parsed?.products ?? base.products).map((p) => ({
    ...p,
    id: p.id ?? uid(),
    groupId: p.groupId ?? null,
    costMode: p.costMode ?? 'manual',
    currency: p.currency ?? 'TRY',
    ingredients: (p.ingredients ?? []).map((i) => ({ ...i, id: i.id ?? uid(), currency: i.currency ?? 'TRY' })),
  }))

  state.fixedCosts = withIds(parsed?.fixedCosts ?? base.fixedCosts)
  state.investments = withIds(parsed?.investments ?? base.investments)

  state.variableCosts = withIds(parsed?.variableCosts ?? []).map((v) => ({
    ...v,
    basis: v.basis ?? 'day',
  }))

  // Vor Fassung 2 gab es ein einzelnes Prozentfeld statt einer Gebührenliste.
  state.fees = parsed?.fees
    ? (parsed.fees ?? []).map((f) => ({ ...f, id: f.id ?? uid() }))
    : Number(parsed?.feePercent) > 0
      ? [{ id: uid(), name: 'Gebühren', percent: parsed.feePercent }]
      : []
  delete state.feePercent

  state.staff = (parsed?.staff ?? base.staff).map((s) => ({
    ...s,
    id: s.id ?? uid(),
    currency: s.currency ?? 'TRY',
    surchargeMode: s.surchargeMode ?? 'percent',
    surcharge: s.surcharge ?? 0,
    surchargeAmount: s.surchargeAmount ?? '',
  }))

  // Verweise auf gelöschte Kategorien würden Posten unsichtbar machen.
  for (const bereich of ['products', 'fixedCosts', 'variableCosts', 'investments']) {
    const erlaubt = new Set(state.groups[bereich].map((g) => g.id))
    state[bereich] = state[bereich].map((item) =>
      item.groupId && !erlaubt.has(item.groupId) ? { ...item, groupId: null } : item,
    )
  }

  return state
}

function withIds(rows) {
  return (rows ?? []).map((r) => ({
    ...r,
    id: r.id ?? uid(),
    groupId: r.groupId ?? null,
    currency: r.currency ?? 'TRY',
  }))
}

/** Lädt den ganzen Stand als Datei herunter, Zutaten und Kategorien eingeschlossen. */
export function exportFile(state) {
  const inhalt = {
    mark: FILE_MARK,
    version: FILE_VERSION,
    savedAt: new Date().toISOString(),
    state,
  }
  const blob = new Blob([JSON.stringify(inhalt, null, 2)], { type: 'application/json' })
  const url = URL.createObjectURL(blob)
  const name = (state.businessName || 'profitrechner')
    .toLowerCase()
    .replace(/[^a-z0-9]+/gi, '-')
    .replace(/^-|-$/g, '')
  const a = document.createElement('a')
  a.href = url
  a.download = `${name || 'profitrechner'}-${new Date().toISOString().slice(0, 10)}.json`
  document.body.appendChild(a)
  a.click()
  a.remove()
  URL.revokeObjectURL(url)
  return a.download
}

/**
 * Liest eine gespeicherte Datei. Wirft, wenn sie nicht vom Profitrechner stammt,
 * damit der Aufrufer den jetzigen Stand unangetastet lassen kann.
 */
export async function importFile(file, lang) {
  const text = await file.text()
  const daten = JSON.parse(text)
  const roh = daten?.mark === FILE_MARK ? daten.state : daten
  if (!roh || typeof roh !== 'object' || !Array.isArray(roh.products)) {
    throw new Error('Kein Profitrechner-Stand')
  }
  return migrate(roh, lang)
}
