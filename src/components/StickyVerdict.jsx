import { useEffect, useState } from 'react'

import { useT } from '../lib/i18n.js'
import { formatMoney } from '../lib/money.js'

/**
 * Schlanke Leiste mit dem Kernwert. Sie erscheint erst, wenn das große Ergebnis
 * nach oben aus dem Blick gescrollt ist, und liegt dann als eigene Ebene über
 * der Seite. Ein hohes klebendes Panel würde stattdessen die Nulllinie darunter
 * verdecken.
 */
export default function StickyVerdict({ r, display, rate, watch }) {
  const t = useT()
  const [zeigen, setZeigen] = useState(false)

  useEffect(() => {
    // Ein einzelner Rect-Read je Scroll ist billig, und React rendert bei
    // gleichem Wert ohnehin nicht neu.
    const pruefen = () => {
      const ziel = watch.current
      if (!ziel) return
      // Sichtbar, sobald das Ergebnis oben aus dem Bild ist.
      setZeigen(ziel.getBoundingClientRect().bottom < 0)
    }
    pruefen()
    window.addEventListener('scroll', pruefen, { passive: true })
    window.addEventListener('resize', pruefen)
    return () => {
      window.removeEventListener('scroll', pruefen)
      window.removeEventListener('resize', pruefen)
    }
  }, [watch])

  const verlust = r.gewinnTag < 0

  return (
    <div
      className={`peek ${zeigen ? 'is-on' : ''} ${verlust ? 'is-loss' : 'is-profit'}`}
      aria-hidden={!zeigen}
    >
      <div className="peek__inner">
        <span className="peek__label">{verlust ? t('result.lossDay') : t('result.profitDay')}</span>
        <strong className="peek__value">{formatMoney(r.gewinnTag, display, rate)}</strong>
        <span className="peek__sub">
          {t('result.perMonthYear', {
            month: formatMoney(r.gewinnMonat, display, rate),
            year: formatMoney(r.gewinnJahr, display, rate),
          })}
        </span>
      </div>
    </div>
  )
}
