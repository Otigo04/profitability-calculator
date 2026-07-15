# profitability-calculator

Gründungsrechner für einen Gastro-Betrieb in der Türkei. Trag Produkte, Zutaten, Kosten und
Personal ein und sieh sofort, ob der Laden trägt: Gewinn pro Tag, Monat und Jahr, die Nulllinie,
Szenarien und die Amortisation.

Oberfläche auf **Deutsch und Türkisch**. Gerechnet wird in türkischer Lira, die Anzeige lässt sich
auf Euro umschalten.

## Starten

```bash
npm install
npm run dev
```

Die App läuft dann auf http://localhost:5173

## Was sie kann

- **Produkte** mit Verkaufspreis, Stückzahl je Tag und Materialkosten. Die Kosten je Stück trägst
  du entweder von Hand ein oder lässt sie aus den **Zutaten** rechnen: 20 kg Hähnchen für 10.000 ₺
  bei 5 Dönern je Kilo ergeben 100 ₺ Fleisch je Döner.
- **Kosten** in vier Töpfen: variable Kosten (pro Tag, pro Monat oder je verkauftem Stück),
  Gebühren als Anteil vom Umsatz (Kartenzahlung, Lieferdienst, Franchise), monatliche Fixkosten
  und Personal mit Lohnnebenkosten als Prozentsatz oder festem Betrag.
- **Kategorien** in jeder Liste, mit Zwischensumme. Posten lassen sich ziehen oder mit den
  Pfeiltasten verschieben, auch über Kategoriegrenzen.
- **Nulllinie**: ab welchem Umsatz am Tag der Laden sich selbst trägt, und wie viel Luft dein Plan
  darüber hat.
- **Szenarien**: ein Regler für die Auslastung zeigt, wie empfindlich der Gewinn reagiert.
- **Erklärungen** hinter jedem Fragezeichen, für Nulllinie, Rohmarge, Umsatzrendite,
  Deckungsbeitrag und Amortisation.
- **PDF-Export** als aufgeräumte A4-Seite mit echtem Text.
- **Datei speichern und laden**: der ganze Stand als JSON, inklusive Zutaten und Kategorien.

Alles bleibt im Browser. Kein Server, keine Anmeldung, kein Konto.

## Hinweise

Der Wechselkurs wird von Hand gepflegt, es gibt keine Live-Kurse. Ausgewiesen wird der Gewinn
**vor Steuern**. Das Ergebnis ist eine eigene Planung und ersetzt keine Steuerberatung.

## Technik

React und Vite, ohne Backend. Die Rechnung steht in `src/lib/calc.js` und ist frei von React und
Formatierung. Texte stehen ausschließlich in `src/lib/i18n.js`, in beiden Sprachen.
Projektregeln und Fallstricke: siehe [CLAUDE.md](CLAUDE.md).
