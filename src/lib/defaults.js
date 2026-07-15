import { translate } from './i18n.js'

let counter = 0
export const uid = () => `${Date.now().toString(36)}-${(counter++).toString(36)}`

/**
 * Beispieldaten, damit beim ersten Öffnen sofort etwas Rechenbares dasteht.
 * Kategorienamen sind ab dem ersten Speichern Nutzerdaten und wandern nicht mit
 * der Sprache mit, deshalb kommen sie beim Anlegen aus der gewählten Sprache.
 */
export const defaultState = (lang = 'de') => {
  const t = (key) => translate(lang, key)
  const speisen = { id: uid(), name: t('cat.food') }
  const getraenke = { id: uid(), name: t('cat.drinks') }
  const laden = { id: uid(), name: t('cat.shop') }
  const verwaltung = { id: uid(), name: t('cat.admin') }
  const ware = { id: uid(), name: t('cat.goods') }
  const kueche = { id: uid(), name: t('cat.kitchen') }
  const einrichtung = { id: uid(), name: t('cat.fitout') }

  return {
    version: 2,
    businessName: lang === 'tr' ? 'Döner dükkânım' : 'Mein Döner-Laden',
    rate: 47.5,
    display: 'TRY',
    openDays: 26,

    groups: {
      products: [speisen, getraenke],
      fixedCosts: [laden, verwaltung],
      variableCosts: [ware],
      investments: [kueche, einrichtung],
    },

    products: [
      {
        id: uid(),
        groupId: speisen.id,
        name: 'Döner',
        price: 150,
        cost: 55,
        qty: 120,
        currency: 'TRY',
        costMode: 'recipe',
        ingredients: [
          // 20 kg Hähnchen für 10.000 ₺ ergibt 500 ₺/kg; 5 Döner je kg, also 100 ₺ je Döner.
          { id: uid(), name: lang === 'tr' ? 'Tavuk eti' : 'Hähnchenfleisch', packQty: 20, unit: 'kg', packPrice: 10000, perUnit: 5, currency: 'TRY' },
          { id: uid(), name: lang === 'tr' ? 'Pide' : 'Fladenbrot', packQty: 50, unit: lang === 'tr' ? 'adet' : 'Stück', packPrice: 500, perUnit: 1, currency: 'TRY' },
        ],
      },
      {
        id: uid(),
        groupId: speisen.id,
        name: lang === 'tr' ? 'Patates' : 'Pommes',
        price: 40,
        cost: 12,
        qty: 45,
        currency: 'TRY',
        costMode: 'manual',
        ingredients: [],
      },
      {
        id: uid(),
        groupId: getraenke.id,
        name: 'Ayran',
        price: 25,
        cost: 8,
        qty: 80,
        currency: 'TRY',
        costMode: 'manual',
        ingredients: [],
      },
    ],

    variableCosts: [
      { id: uid(), groupId: ware.id, name: lang === 'tr' ? 'Salata ve sebze' : 'Salat und Gemüse', amount: 600, basis: 'day', currency: 'TRY' },
      { id: uid(), groupId: ware.id, name: lang === 'tr' ? 'Soslar' : 'Soßen', amount: 450, basis: 'day', currency: 'TRY' },
      { id: uid(), groupId: ware.id, name: lang === 'tr' ? 'Ambalaj' : 'Verpackung', amount: 3, basis: 'unit', currency: 'TRY' },
    ],

    fees: [
      { id: uid(), name: lang === 'tr' ? 'Kart ödemesi' : 'Kartenzahlung', percent: 2 },
    ],

    fixedCosts: [
      { id: uid(), groupId: laden.id, name: lang === 'tr' ? 'Kira' : 'Miete', amount: 35000, currency: 'TRY' },
      { id: uid(), groupId: laden.id, name: lang === 'tr' ? 'Elektrik ve gaz' : 'Strom und Gas', amount: 12000, currency: 'TRY' },
      { id: uid(), groupId: verwaltung.id, name: lang === 'tr' ? 'Sigorta' : 'Versicherung', amount: 3500, currency: 'TRY' },
      { id: uid(), groupId: verwaltung.id, name: 'Internet', amount: 900, currency: 'TRY' },
    ],

    staff: [
      { id: uid(), role: lang === 'tr' ? 'Usta' : 'Koch', count: 1, wage: 28000, surchargeMode: 'percent', surcharge: 22.5, surchargeAmount: '', currency: 'TRY' },
      { id: uid(), role: lang === 'tr' ? 'Yardımcı' : 'Aushilfe', count: 2, wage: 18000, surchargeMode: 'percent', surcharge: 22.5, surchargeAmount: '', currency: 'TRY' },
    ],

    investments: [
      { id: uid(), groupId: kueche.id, name: lang === 'tr' ? 'Döner ocağı' : 'Dönergrill', amount: 180000, currency: 'TRY' },
      { id: uid(), groupId: einrichtung.id, name: lang === 'tr' ? 'Tadilat' : 'Umbau', amount: 250000, currency: 'TRY' },
      { id: uid(), groupId: einrichtung.id, name: lang === 'tr' ? 'Depozito' : 'Kaution', amount: 70000, currency: 'TRY' },
    ],
  }
}

export const emptyProduct = (groupId = null) => ({
  id: uid(),
  groupId,
  name: '',
  price: '',
  cost: '',
  qty: '',
  currency: 'TRY',
  costMode: 'manual',
  ingredients: [],
})

export const emptyIngredient = () => ({
  id: uid(),
  name: '',
  packQty: '',
  unit: 'kg',
  packPrice: '',
  perUnit: '',
  currency: 'TRY',
})

export const emptyCost = (groupId = null) => ({
  id: uid(),
  groupId,
  name: '',
  amount: '',
  currency: 'TRY',
})

export const emptyVariable = (groupId = null) => ({
  id: uid(),
  groupId,
  name: '',
  amount: '',
  basis: 'day',
  currency: 'TRY',
})

export const emptyFee = () => ({ id: uid(), name: '', percent: '' })

export const emptyStaff = () => ({
  id: uid(),
  role: '',
  count: 1,
  wage: '',
  surchargeMode: 'percent',
  surcharge: 22.5,
  surchargeAmount: '',
  currency: 'TRY',
})

export const emptyGroup = (name = '') => ({ id: uid(), name })
