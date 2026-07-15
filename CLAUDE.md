# Profitrechner

Webapp zur Gründungsrechnung für einen Gastro-Betrieb in der Türkei. Der Nutzer trägt Produkte,
Zutaten, Kosten und Personal ein und sieht sofort, ob der Laden trägt: Gewinn pro Tag, Monat und
Jahr, die Nulllinie, Szenarien und die Amortisation. Das Ergebnis lässt sich als PDF sichern und
der ganze Stand als Datei speichern und wieder laden.

Bedienoberfläche: Deutsch und Türkisch. Rechnungswährung: türkische Lira, Anzeige wahlweise Euro.

## Die zwei Regeln, die nicht verhandelbar sind

### 1. Alles ist zweisprachig

Jeder sichtbare Text steht in `src/lib/i18n.js` unter einem Schlüssel, in **beiden** Sprachen.
Kein Text gehört fest in eine Komponente, auch nicht "nur kurz" oder "nur ein Wort".

```jsx
// falsch
<h2>Fixkosten</h2>
<button aria-label="Zeile entfernen">×</button>

// richtig
const t = useT()
<h2>{t('fixed.title')}</h2>
<button aria-label={t('list.remove', { name: r.name })}>×</button>
```

Das gilt auch für `aria-label`, `title`, `placeholder`, Fehlermeldungen, `confirm`-Texte und die
Druckansicht. Eine neue Zeile heißt: neuer Schlüssel in `de` **und** `tr`. Fehlt der türkische
Text, fällt die App auf Deutsch zurück und warnt in der Konsole; das ist ein Notnagel, kein
Freibrief.

Prüfen lässt sich das so (in der Browser-Konsole der laufenden App):

```js
const { dict } = await import('/src/lib/i18n.js')
Object.keys(dict.de).filter((k) => !(k in dict.tr))   // muss leer sein
Object.keys(dict.tr).filter((k) => !(k in dict.de))   // muss leer sein
```

Türkisch ist kein Anhängsel: die App heißt dort `Kâr Hesaplayıcı`, Datum und Zahlen folgen
`t.locale`. Türkische Sonderzeichen (ı, İ, ş, ğ, ç, ö, ü) müssen korrekt gesetzt sein, niemals
durch ASCII ersetzt.

**Nutzerdaten werden nicht übersetzt.** Kategorienamen, Produktnamen und der Betriebsname gehören
dem Nutzer. Sie kommen beim ersten Anlegen aus der gewählten Sprache (`defaultState(lang)`) und
bleiben danach unangetastet, auch wenn die Sprache wechselt.

### 2. Keine Gedankenstriche

In sichtbaren Texten stehen keine Gedankenstriche (`—`, `–`). Sie klingen nach Maschine. Nutze
einen Punkt, einen Doppelpunkt, ein Komma oder zwei Sätze.

```
falsch:  Läuft jeden Monat — egal wie viel du verkaufst.
richtig: Läuft jeden Monat, egal wie viel du verkaufst.
```

Auch als Platzhalter für leere Werte kein `—`: entweder ein sprechender Text (`t('result.paybackNever')`)
oder gar nichts. Prüfen: `rg '[—–]' src/` darf in Texten nichts finden.

## Aufbau

```
src/
├── main.jsx                 Einstieg, lädt Schriften und Stile
├── App.jsx                  Zustand, Sprache, Datei laden und sichern, Layout
├── styles.css               Tokens, Layout, Druck-CSS
├── lib/
│   ├── i18n.js              Wörterbuch de/tr, LangContext, useT
│   ├── calc.js              reine Rechenfunktionen, kein React, keine Texte
│   ├── money.js             Währungsumrechnung und Formatierung
│   ├── reorder.js           Umsortieren über Kategorien hinweg
│   ├── storage.js           localStorage, Migration, Datei-Export und -Import
│   └── defaults.js          Beispieldaten und leere Zeilen
└── components/              eine Datei je Baustein
```

**`calc.js` bleibt rein.** Keine React-Importe, keine Formatierung, keine Texte. Nur Zahlen rein,
Zahlen raus. Das hält die Rechnung in Node testbar und verhindert, dass Rundung für die Anzeige in
die Rechnung zurückleckt.

**Alles rechnet in Lira.** Jeder Betrag trägt seine eigene Währung (`currency`) und wird über
`toTRY(betrag, currency, rate)` normalisiert. Erst beim Formatieren geht es mit `formatMoney` in
die Anzeigewährung zurück. Nie zwischendurch umrechnen.

## Rechenmodell

```
menge_i            = stückzahl_i × auslastung
umsatzTag          = Σ (verkaufspreis_i × menge_i)
wareneinsatzTag    = Σ (kosten_i × menge_i)          kosten_i aus Rezept oder von Hand
variableTag        = Σ variable Kosten, auf Tag gebracht (Tag | Monat/Öffnungstage | je Stück × Menge)
gebuehrenTag       = umsatzTag × (Σ gebühren% / 100)
deckungsbeitragTag = umsatzTag − wareneinsatzTag − variableTag − gebuehrenTag

fixTag             = (Σ fixkosten + Σ personal) / öffnungstage
gewinnTag          = deckungsbeitragTag − fixTag
gewinnMonat        = gewinnTag × öffnungstage

rohmarge           = deckungsbeitragTag / umsatzTag
breakEvenUmsatzTag = fixTag / rohmarge
amortisationMonate = investition / gewinnMonat
```

Zutat je Stück: `gebindepreis / gebindemenge / portionen je einheit`.
Beispiel: 20 kg Hähnchen für 10.000 ₺ ergibt 500 ₺/kg, bei 5 Dönern je kg sind das 100 ₺ je Döner.

Personal: `(brutto + nebenkosten) × anzahl`, Nebenkosten wahlweise Prozent vom Lohn oder fester Betrag.

### Randfälle sind Pflicht, nicht Kür

Keine Rechnung darf `NaN` oder `Infinity` in die Anzeige lassen.

| Fall | Verhalten |
|---|---|
| Umsatz 0 | `breakEvenUmsatzTag = null`, eigene Meldung ("noch kein Umsatz"), nicht die Verlustmeldung |
| Deckungsbeitrag ≤ 0 | `breakEvenUmsatzTag = null`, Meldung "nicht erreichbar" |
| Gewinn ≤ 0 | `amortisationMonate = null` |
| Öffnungstage 0 | keine Division, Tageswerte 0 |
| leeres oder ungültiges Feld | `num()` macht 0 daraus |
| Kurs 0 oder negativ | `safeRate()` nimmt 1, sonst wäre alles 0 oder unendlich |

`null` heißt "gibt es nicht" und wird in der UI zu einem erklärenden Satz. Niemals `0` als Ersatz.

## Datenmodell und Migration

Der Stand liegt in `localStorage` unter `profitrechner.v1` und ist derselbe, der als Datei
gespeichert wird (`{ mark, version, savedAt, state }`).

**Jede Modelländerung braucht einen Schritt in `migrate()` in `storage.js`.** Alte Stände liegen in
den Browsern der Nutzer und in ihren Dateien. `migrate()` füllt fehlende Felder auf, statt
`undefined` durchzureichen, und hängt Posten, deren Kategorie gelöscht wurde, wieder unter "ohne
Kategorie". Prüfen mit einem alten, minimalen Objekt:

```js
const { migrate } = await import('/src/lib/storage.js')
migrate({ products: [{ name: 'Alt', price: 10, cost: 4, qty: 5 }] }, 'de')  // darf nicht werfen
```

Listen mit Kategorien (`products`, `fixedCosts`, `variableCosts`, `investments`): Die
Array-Reihenfolge ist die Anzeigereihenfolge, `groupId` die Kategorie, `null` heißt ohne Kategorie.
Verschieben heißt umsetzen im Array plus `groupId` des Ziels, siehe `reorder.js`.

## Oberfläche

Preistafel-Ästhetik: Fliesen-Weiß, Nazar-Blau, gedecktes Grün für Gewinn, Fahnenrot für Verlust,
Safran als einziger Akzent. IBM Plex, lokal gebündelt über `@fontsource`, **kein CDN**. Zahlen immer
in `var(--mono)` mit `font-variant-numeric: tabular-nums`, damit Spalten untereinander stehen.

Regeln, die schon einmal gebrochen wurden und wehgetan haben:

- **Kein hohes klebendes Panel.** Ein `position: sticky` Ergebnis mit `z-index` legt sich über die
  Nulllinie darunter. Den Kernwert hält beim Scrollen die schlanke `.peek`-Leiste (46 px), die
  erscheint, sobald das Ergebnis oben austritt.
- **Die Seite scrollt nie seitlich.** Breite Tabellen (Zutaten, Szenarien) bekommen einen eigenen
  `overflow-x: auto` Container mit `min-width` auf der Tabelle. Prüfen bei 380 px:
  `document.documentElement.scrollWidth > window.innerWidth` muss `false` sein.
- **Kein `display: grid` für Inline-Zeichen.** Grid macht aus `₺`, `/` und `€` je ein eigenes Item
  in eigener Zeile. Für nebeneinander: `flex`.
- **Erklären statt behaupten.** Jede Kennzahl, die nicht selbsterklärend ist (Nulllinie,
  Rohmarge, Umsatzrendite, Deckungsbeitrag, Amortisation, Gebühren, variable Kosten), bekommt ein
  `<Help topic="..." />`. Der Text erklärt, was es ist, wie es gerechnet wird und was der Wert
  praktisch bedeutet, mit einer konkreten Zahl als Beispiel.

Barrierefreiheit als Untergrenze: sichtbarer Fokus, Tastaturbedienung (Sortieren geht mit den
Pfeiltasten am Anfasser), `prefers-reduced-motion` respektiert, Bedienelemente mit `aria-label`.

## Verifikation

Behauptungen über Zahlen werden nachgerechnet, nicht geschätzt. Die Beispieldaten sind der
Prüfstein: 120 Döner à 150 ₺, 45 Pommes à 40 ₺, 80 Ayran à 25 ₺ ergeben **21.800 ₺ Umsatz am Tag**.
20 kg Hähnchen für 10.000 ₺ bei 5 Dönern je kg ergeben **100 ₺ Fleisch je Döner**.

Rechenkern in Node prüfen, ohne Browser:

```js
import { pathToFileURL } from 'node:url'
const { calculate } = await import(pathToFileURL('src/lib/calc.js').href)
```

Vor dem Melden einer Änderung mindestens:

1. `npm run dev`, die betroffene Stelle im Browser tatsächlich bedienen, nicht nur ansehen.
2. Randfälle klicken: alle Mengen 0, Fixkosten über dem Deckungsbeitrag, Öffnungstage 0.
3. Beide Sprachen umschalten, auch die Druckansicht.
4. Datei sichern, neu laden, Datei laden: der Stand muss identisch zurückkommen, Zutaten und
   Kategorien eingeschlossen.
5. Konsole muss fehlerfrei sein.

### Fallstricke beim Prüfen im Browser

Der Automatisierungs-Tab läuft oft mit `document.visibilityState === 'hidden'`. Dann feuern
**IntersectionObserver, requestAnimationFrame, Transitions und sogar Scroll-Events nicht**. Ein Test,
der daran scheitert, beweist keinen Fehler im Code. Scroll-Verhalten prüft man dort mit einem
von Hand ausgelösten Event:

```js
window.scrollTo(0, 700)
window.dispatchEvent(new Event('scroll'))
```

Schmale Fenster lassen sich nicht immer per `resize` prüfen (Vollbild). Ein `iframe` mit fester
Breite auf `/` zeigt die Media Queries zuverlässig.

`confirm()` und `alert()` blockieren die Automatisierung. Beim Testen die Funktion aus
`storage.js` direkt aufrufen, statt den Knopf zu klicken.

## Was die App nicht tut

Keine Steuern (Gewinn steht ausdrücklich vor Steuern), kein Server, keine Anmeldung, keine
Live-Wechselkurse. Der Kurs wird von Hand gepflegt. Wenn Steuern dazukommen, gehören sie in
`calc.js` hinter den Gewinn und brauchen Erklärtexte in beiden Sprachen.
