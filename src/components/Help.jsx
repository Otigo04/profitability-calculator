import { useEffect, useId, useRef, useState } from 'react'

import { useT } from '../lib/i18n.js'

/**
 * Fragezeichen, das eine Erklärung aufklappt. Der Text kommt aus dem Wörterbuch
 * unter help.<thema>.title und help.<thema>.body; Absätze werden mit \n\n getrennt.
 */
export default function Help({ topic, align = 'left' }) {
  const t = useT()
  const [offen, setOffen] = useState(false)
  const wrap = useRef(null)
  const id = useId()

  useEffect(() => {
    if (!offen) return
    const zu = (e) => {
      if (e.key === 'Escape') setOffen(false)
    }
    const daneben = (e) => {
      if (!wrap.current?.contains(e.target)) setOffen(false)
    }
    document.addEventListener('keydown', zu)
    document.addEventListener('mousedown', daneben)
    return () => {
      document.removeEventListener('keydown', zu)
      document.removeEventListener('mousedown', daneben)
    }
  }, [offen])

  const absaetze = t(`help.${topic}.body`).split('\n\n')

  return (
    <span className="help" ref={wrap}>
      <button
        type="button"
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
        <span className={`help__pop help__pop--${align}`} id={id} role="dialog">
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
