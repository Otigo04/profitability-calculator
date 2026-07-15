import { useEffect, useMemo, useRef, useState } from 'react'

import ProductTable from './components/ProductTable.jsx'
import CostList from './components/CostList.jsx'
import VariableList from './components/VariableList.jsx'
import FeeList from './components/FeeList.jsx'
import StaffList from './components/StaffList.jsx'
import SettingsBar from './components/SettingsBar.jsx'
import ResultPanel from './components/ResultPanel.jsx'
import BreakEven from './components/BreakEven.jsx'
import ScenarioSlider from './components/ScenarioSlider.jsx'
import ProfitPerProduct from './components/ProfitPerProduct.jsx'
import StickyVerdict from './components/StickyVerdict.jsx'
import PrintReport from './components/PrintReport.jsx'

import { calculate } from './lib/calc.js'
import { defaultState } from './lib/defaults.js'
import { LANGS, LangContext, detectLang, translate } from './lib/i18n.js'
import {
  clear,
  exportFile,
  importFile,
  load as loadState,
  loadLang,
  save,
  saveLang,
} from './lib/storage.js'

export default function App() {
  const [lang, setLang] = useState(() => loadLang() ?? detectLang())
  const [state, setState] = useState(() => loadState(lang))
  const [load, setLoad] = useState(1)
  const datei = useRef(null)
  const ergebnis = useRef(null)

  const t = (key, vars) => translate(lang, key, vars)

  useEffect(() => {
    save(state)
  }, [state])

  useEffect(() => {
    saveLang(lang)
    document.documentElement.lang = lang
    document.title = translate(lang, 'app.title')
  }, [lang])

  const patch = (p) => setState((s) => ({ ...s, ...p }))

  const r = useMemo(() => calculate(state, load), [state, load])
  const rate = state.rate
  const display = state.display

  const reset = () => {
    if (!confirm(t('frame.resetConfirm'))) return
    clear()
    setState(defaultState(lang))
    setLoad(1)
  }

  const oeffnen = async (e) => {
    const file = e.target.files?.[0]
    e.target.value = ''
    if (!file) return
    try {
      const geladen = await importFile(file, lang)
      if (!confirm(t('file.confirm'))) return
      setState(geladen)
      setLoad(1)
    } catch {
      alert(t('file.error'))
    }
  }

  return (
    <LangContext.Provider value={lang}>
      <StickyVerdict r={r} display={display} rate={rate} watch={ergebnis} />

      <div className="app">
        <header className="masthead">
          <div className="masthead__mark" aria-hidden="true">
            ₺<span>/</span>€
          </div>
          <div className="masthead__text">
            <h1>{t('app.title')}</h1>
            <p>{t('app.claim')}</p>
          </div>

          <div className="masthead__tools">
            <div className="toggle toggle--lang" role="group" aria-label="Sprache, Dil">
              {LANGS.map((l) => (
                <button
                  key={l}
                  type="button"
                  className={`toggle__opt ${lang === l ? 'is-on' : ''}`}
                  aria-pressed={lang === l}
                  lang={l}
                  onClick={() => setLang(l)}
                >
                  {l.toUpperCase()}
                </button>
              ))}
            </div>
            <button type="button" className="tool-btn" onClick={() => exportFile(state)}>
              {t('app.save')}
            </button>
            <button type="button" className="tool-btn" onClick={() => datei.current?.click()}>
              {t('app.open')}
            </button>
            <button type="button" className="print-btn" onClick={() => window.print()}>
              {t('app.print')}
            </button>
            <input
              type="file"
              accept="application/json,.json"
              ref={datei}
              onChange={oeffnen}
              hidden
            />
          </div>
        </header>

        <div className="layout">
          <div className="col col--input">
            <SettingsBar state={state} onPatch={patch} onReset={reset} />

            <ProductTable state={state} rate={rate} display={display} onPatch={patch} />

            <VariableList state={state} r={r} rate={rate} display={display} onPatch={patch} />

            <FeeList
              fees={state.fees}
              r={r}
              rate={rate}
              display={display}
              onChange={(fees) => patch({ fees })}
            />

            <CostList
              title={t('fixed.title')}
              hint={t('fixed.hint')}
              rows={state.fixedCosts}
              groups={state.groups.fixedCosts}
              total={r.fixkostenMonat}
              rate={rate}
              display={display}
              addLabel={t('fixed.add')}
              placeholder={t('fixed.placeholder')}
              onRows={(fixedCosts) => patch({ fixedCosts })}
              onGroups={(g) => patch({ groups: { ...state.groups, fixedCosts: g } })}
            />

            <StaffList
              staff={state.staff}
              total={r.personalMonat}
              nebenkosten={r.personalNebenkosten}
              rate={rate}
              display={display}
              onChange={(staff) => patch({ staff })}
            />

            <CostList
              title={t('invest.title')}
              hint={t('invest.hint')}
              rows={state.investments}
              groups={state.groups.investments}
              total={r.investitionSumme}
              rate={rate}
              display={display}
              addLabel={t('invest.add')}
              placeholder={t('invest.placeholder')}
              onRows={(investments) => patch({ investments })}
              onGroups={(g) => patch({ groups: { ...state.groups, investments: g } })}
            />
          </div>

          <div className="col col--output">
            <div ref={ergebnis}>
              <ResultPanel r={r} display={display} rate={rate} />
            </div>
            <BreakEven r={r} state={state} display={display} rate={rate} />
            <ScenarioSlider
              state={state}
              load={load}
              onLoad={setLoad}
              display={display}
              rate={rate}
            />
            <ProfitPerProduct r={r} display={display} rate={rate} />
          </div>
        </div>

        <footer className="foot">{t('app.foot')}</footer>
      </div>

      <PrintReport state={state} r={r} load={load} />
    </LangContext.Provider>
  )
}
