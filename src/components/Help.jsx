import { useCallback, useEffect, useId, useLayoutEffect, useRef, useState } from 'react'

import { useT } from '../lib/i18n.js'

/**
 * Fragezeichen, das eine Erklärung aufklappt. Der Text kommt aus dem Wörterbuch
 * unter help.<thema>.title und help.<thema>.body; Absätze werden mit \n\n getrennt.
 *
 * Das Aufklappfenster liegt bewusst auf `position: fixed` und wird von Hand
 * gesetzt: Innerhalb des Ergebnis-Panels und der Tabellen gibt es Container mit
 * `overflow: hidden`, die ein absolut gesetztes Fenster abschneiden würden.
 */
export default function Help({ topic, align = 'left' }) {
  const t = useT()
  const [offen, setOffen] = useState(false)
  const [pos, setPos] = useState(null)
  const knopf = useRef(null)
  const pop = useRef(null)
  const id = useId()

  const platzieren = useCallback(() => {
    const b = knopf.current?.getBoundingClientRect()
    if (!b) return
    const breite = pop.current?.offsetWidth ?? 336
    const hoehe = pop.current?.offsetHeight ?? 200
    const rand = 8

    let links = align === 'right' ? b.right - breite : b.left
    // Nie über den Fensterrand hinaus.
    links = Math.min(Math.max(rand, links), window.innerWidth - breite - rand)

    // Unter den Knopf, außer da ist kein Platz mehr; dann darüber.
    const untenPlatz = window.innerHeight - b.bottom - rand
    let oben = untenPlatz < hoehe && b.top > hoehe + rand ? b.top - hoehe - 6 : b.bottom + 6
    // Nie unter den Fensterrand rutschen, auch wenn beides eng ist.
    oben = Math.min(Math.max(rand, oben), window.innerHeight - hoehe - rand)

    setPos({ left: links, top: oben })
  }, [align])

  useLayoutEffect(() => {
    if (offen) platzieren()
  }, [offen, platzieren])

  useEffect(() => {
    if (!offen) return
    const zu = (e) => {
      if (e.key === 'Escape') setOffen(false)
    }
    const daneben = (e) => {
      if (!pop.current?.contains(e.target) && !knopf.current?.contains(e.target)) setOffen(false)
    }
    // Beim Scrollen mitwandern, sonst steht die Erklärung neben ihrem Fragezeichen.
    document.addEventListener('keydown', zu)
    document.addEventListener('mousedown', daneben)
    window.addEventListener('scroll', platzieren, true)
    window.addEventListener('resize', platzieren)
    return () => {
      document.removeEventListener('keydown', zu)
      document.removeEventListener('mousedown', daneben)
      window.removeEventListener('scroll', platzieren, true)
      window.removeEventListener('resize', platzieren)
    }
  }, [offen, platzieren])

  const absaetze = t(`help.${topic}.body`).split('\n\n')

  return (
    <span className="help">
      <button
        type="button"
        ref={knopf}
        className={`help__btn ${offen ? 'is-on' : ''}`}
        aria-expanded={offen}
        aria-controls={id}
        aria-label={t('help.open')}
        title={t('help.open')}
        onClick={() => setOffen((o) => !o)}
      >
        ?
      </button>

      {offen && (
        <span
          className="help__pop"
          id={id}
          role="dialog"
          ref={pop}
          style={{ left: pos?.left ?? -9999, top: pos?.top ?? -9999, visibility: pos ? 'visible' : 'hidden' }}
        >
          <strong className="help__title">{t(`help.${topic}.title`)}</strong>
          {absaetze.map((p, i) => (
            <span className="help__p" key={i}>
              {p}
            </span>
          ))}
          <button type="button" className="help__close" onClick={() => setOffen(false)}>
            {t('help.close')}
          </button>
        </span>
      )}
    </span>
  )
}
