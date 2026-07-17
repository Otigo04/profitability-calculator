import { createContext, useContext } from 'react'

/**
 * Jeder sichtbare Text steht hier in beiden Sprachen. Kein Text gehört fest in
 * eine Komponente. Neue Zeile heißt: neuer Schlüssel in de UND tr.
 */
export const dict = {
  de: {
    'app.title': 'Profitrechner',
    'app.claim': 'Rechne durch, ob dein Laden trägt, bevor du den Mietvertrag unterschreibst.',
    'app.print': 'Als PDF sichern',
    'app.save': 'Datei speichern',
    'app.open': 'Datei laden',
    'app.foot':
      'Gewinn vor Steuern. Alles rechnet in Lira, der Euro-Wert folgt deinem Kurs. Deine Eingaben bleiben in diesem Browser.',

    'lang.de': 'Deutsch',
    'lang.tr': 'Türkisch',

    'frame.title': 'Rahmen',
    'frame.business': 'Betrieb',
    'frame.businessPlaceholder': 'Name des Ladens',
    'frame.rate': 'Kurs: 1 € entspricht',
    'frame.openDays': 'Öffnungstage/Monat',
    'frame.display': 'Anzeige',
    'frame.displayTRY': 'Lira ₺',
    'frame.displayEUR': 'Euro €',
    'frame.rateNote': '1 € = {rate} ₺',
    'frame.reset': 'Auf Beispielwerte zurücksetzen',
    'frame.resetConfirm': 'Alle Eingaben durch die Beispielwerte ersetzen?',

    'products.title': 'Was du verkaufst',
    'products.hint':
      'Preis, Materialkosten und geschätzte Stückzahl je Öffnungstag. Die Kosten je Stück kannst du eintragen oder aus den Zutaten rechnen lassen.',
    'products.name': 'Produkt',
    'products.price': 'Verkauf',
    'products.cost': 'Kosten/St.',
    'products.qty': 'Stück/Tag',
    'products.profit': 'Gewinn/Tag',
    'products.add': 'Produkt',
    'products.placeholder': 'z.B. Döner',
    'products.recipe': 'Zutaten',
    'products.recipeShow': 'Zutaten zeigen',
    'products.recipeUse': 'Aus Zutaten rechnen',
    'products.recipeFrom': 'Aus den Zutaten gerechnet',
    'products.manual': 'Kosten stattdessen von Hand eintragen',
    'products.revenueTitle': '{value} Umsatz vor Kosten',

    'recipe.ingredient': 'Zutat',
    'recipe.packQty': 'Menge',
    'recipe.unit': 'Einheit',
    'recipe.packPrice': 'Einkauf',
    'recipe.perUnit': 'Stück je Einheit',
    'recipe.cost': 'Kosten/St.',
    'recipe.add': 'Zutat',
    'recipe.placeholder': 'z.B. Hähnchenfleisch',
    'recipe.note': '{price} je {unit}, reicht für {count} Stück',
    'recipe.noteMissing': 'Einkaufsmenge und Stück je Einheit fehlen',
    'recipe.total': 'Material je {name}',
    'recipe.totalFallback': 'Stück',
    'recipe.unitPick': 'Einheit wählen',
    'recipe.unitCustomLabel': 'Eigene Einheit',
    'recipe.unit.kg': 'kg',
    'recipe.unit.g': 'g',
    'recipe.unit.l': 'l',
    'recipe.unit.ml': 'ml',
    'recipe.unit.piece': 'Stück',
    'recipe.unit.pack': 'Packung',
    'recipe.unit.portion': 'Portion',
    'recipe.unit.custom': 'Eigene…',

    'fixed.title': 'Fixkosten',
    'fixed.hint': 'Läuft jeden Monat, egal wie viel du verkaufst.',
    'fixed.add': 'Kostenposten',
    'fixed.placeholder': 'z.B. Miete',

    'variable.title': 'Variable Kosten',
    'variable.hint':
      'Material und Verbrauch, das du nicht als Zutat je Produkt führen willst. Der Bezug sagt, worauf sich der Betrag bezieht.',
    'variable.add': 'Kostenposten',
    'variable.placeholder': 'z.B. Salat und Soßen',
    'variable.basis': 'Bezug',
    'variable.basisDay': 'pro Tag',
    'variable.basisMonth': 'pro Monat',
    'variable.basisUnit': 'je Stück',
    'variable.basisUnitNote': 'je verkauftem Stück, über alle Produkte',
    'variable.perDay': 'zusammen pro Tag',

    'fees.title': 'Gebühren vom Umsatz',
    'fees.hint':
      'Alles, was als Anteil vom Umsatz abgeht: Lieferdienst, Kartenzahlung, Franchise, Pacht vom Umsatz.',
    'fees.add': 'Gebühr',
    'fees.placeholder': 'z.B. Kartenzahlung',
    'fees.share': 'Anteil',
    'fees.amount': 'pro Tag',
    'fees.total': 'zusammen',

    'staff.title': 'Personal',
    'staff.hint':
      'Bruttolohn je Person und Monat. Die Lohnnebenkosten (SGK, Umlagen) kommen als Aufschlag obendrauf.',
    'staff.role': 'Rolle',
    'staff.count': 'Anzahl',
    'staff.wage': 'Brutto/Monat',
    'staff.surcharge': 'Nebenkosten',
    'staff.cost': 'Kostet/Monat',
    'staff.add': 'Person',
    'staff.placeholder': 'z.B. Koch',
    'staff.modePercent': 'Anteil vom Lohn in Prozent',
    'staff.modeAmount': 'Fester Betrag je Person und Monat',
    'staff.ofWhich': 'davon {amount} Nebenkosten',

    'invest.title': 'Startinvestition',
    'invest.hint': 'Einmalig, vor der Eröffnung.',
    'invest.add': 'Investition',
    'invest.placeholder': 'z.B. Dönergrill',

    'list.sum': 'Summe',
    'list.addCategory': 'Kategorie',
    'list.categoryPlaceholder': 'Name der Kategorie',
    'list.categoryRemove': 'Kategorie auflösen',
    'list.uncategorized': 'Ohne Kategorie',
    'list.drag': 'Zum Verschieben ziehen, oder mit den Pfeiltasten bewegen',
    'list.remove': '{name} entfernen',
    'list.removeFallback': 'Eintrag',

    'result.profitDay': 'Gewinn pro Tag',
    'result.lossDay': 'Verlust pro Tag',
    'result.perMonthYear': '{month} im Monat, {year} im Jahr',
    'result.ledger': 'Rechnung',
    'result.perDay': 'pro Tag',
    'result.perMonth': 'pro Monat',
    'result.perYear': 'pro Jahr',
    'result.revenue': 'Umsatz',
    'result.share': 'Anteil',
    'result.shareTitle': 'Anteil am Umsatz',
    'result.material': 'Wareneinsatz',
    'result.variable': 'Variable Kosten',
    'result.fees': 'Gebühren',
    'result.contribution': 'Deckungsbeitrag',
    'result.fixed': 'Fixkosten',
    'result.staff': 'Personal',
    'result.profit': 'Gewinn vor Steuern',
    'result.margin': 'Umsatzrendite',
    'result.grossMargin': 'Rohmarge',
    'result.investment': 'Investition',
    'result.payback': 'Wieder drin nach',
    'result.paybackMonths': '{months} Mon.',
    'result.paybackNever': 'noch nicht',

    'be.title': 'Nulllinie',
    'be.hint': 'Ab hier trägt sich der Laden selbst.',
    'be.plan': 'Plan',
    'be.line': 'Nulllinie',
    'be.perDay': '/Tag',
    'be.needQty': 'Nötig sind rund {qty} {name} am Tag statt der geplanten {planned}, bei gleichem Produktmix.',
    'be.above':
      'Der Plan liegt {pct} über der Nulllinie. So viel darf das Geschäft einbrechen, bevor es Geld kostet.',
    'be.below': 'Der Plan liegt {pct} unter der Nulllinie. So läuft der Laden auf Verlust.',
    'be.noRevenue':
      'Noch kein Umsatz geplant. Trag oben Preise und Stückzahlen ein, dann steht hier, ab wann sich der Laden trägt.',
    'be.impossible':
      'Nicht erreichbar: Jeder Verkauf kostet mehr, als er einbringt. Auch unbegrenzter Umsatz trägt die Fixkosten dann nicht. Die Verkaufspreise oder die Materialkosten müssen sich ändern.',

    'scenario.title': 'Wenn es anders läuft',
    'scenario.hint':
      'Zieh die Auslastung. Alle Stückzahlen skalieren mit, das Ergebnis rechnet sofort nach.',
    'scenario.load': 'Auslastung in Prozent vom Plan',
    'scenario.row': 'Gewinn/Monat',
    'scenario.head': 'Auslastung',

    'bars.title': 'Was den Laden trägt',
    'bars.hint': 'Rohertrag je Produkt und Tag, vor Fixkosten.',
    'bars.unnamed': 'Ohne Namen',
    'bars.revenueShort': '{value} Umsatz/Tag',

    'help.open': 'Was bedeutet das?',
    'help.close': 'Schließen',

    'help.be.title': 'Nulllinie (Break-Even)',
    'help.be.body':
      'Die Nulllinie ist der Umsatz, bei dem du weder Gewinn noch Verlust machst. Darunter zahlst du drauf, darüber verdienst du.\n\nGerechnet wird so: Von jedem verkauften Döner bleibt nach Material, variablen Kosten und Gebühren ein Rest übrig, der Deckungsbeitrag. Dieser Rest muss zuerst Miete, Strom und Löhne bezahlen. Die Nulllinie ist erreicht, wenn er genau dafür reicht.\n\nFormel: Fixkosten pro Tag geteilt durch die Rohmarge. Bei 4.438 ₺ Fixkosten am Tag und einer Rohmarge von 31 % brauchst du rund 14.300 ₺ Umsatz am Tag.',

    'help.scenario.title': 'Wenn es anders läuft',
    'help.scenario.body':
      'Deine Stückzahlen sind eine Schätzung. Dieser Regler prüft, wie empfindlich dein Ergebnis darauf reagiert.\n\n100 % heißt: genau so viel, wie du geplant hast. 60 % heißt: es kommen nur 60 von 100 geplanten Kunden.\n\nWichtig ist die Tabelle darunter: Fixkosten laufen weiter, auch wenn niemand kommt. Deshalb fällt der Gewinn viel schneller als der Umsatz. Wenn der Laden schon bei 80 % ins Minus rutscht, ist die Planung zu knapp.\n\nDer Wareneinsatz skaliert mit: Verkaufst du weniger, kaufst du auch weniger Zutaten, die Materialkosten sinken im gleichen Verhältnis. Genauso variable Kosten, die "je Stück" gerechnet sind. Nur Miete, Nebenkosten und Löhne bleiben gleich, egal wie viel du verkaufst.',

    'help.margin.title': 'Umsatzrendite',
    'help.margin.body':
      'Wie viel von jeder Lira Umsatz am Ende als Gewinn übrig bleibt, nach allen Kosten.\n\nBei 10 % Umsatzrendite bleiben dir von 100 ₺ Umsatz 10 ₺ Gewinn. In der Gastronomie gelten 5 bis 15 % als üblich. Ist der Wert negativ, machst du Verlust.',

    'help.grossMargin.title': 'Rohmarge',
    'help.grossMargin.body':
      'Wie viel von jeder Lira Umsatz übrig bleibt, nachdem nur Material, variable Kosten und Gebühren abgezogen sind. Miete und Löhne sind hier noch nicht abgezogen.\n\nBei 60 % Rohmarge bleiben von 100 ₺ Umsatz 60 ₺, um Fixkosten zu decken und Gewinn zu machen. Je höher, desto schneller ist die Nulllinie erreicht.',

    'help.contribution.title': 'Deckungsbeitrag',
    'help.contribution.body':
      'Was nach Material, variablen Kosten und Gebühren übrig bleibt, um Fixkosten zu decken.\n\nBeispiel: Ein Döner für 150 ₺ mit 115 ₺ Material bringt 35 ₺ Deckungsbeitrag. Verkaufst du 120 Stück, sind das 4.200 ₺ am Tag. Erst wenn davon Miete, Strom und Löhne bezahlt sind, beginnt der Gewinn.',

    'help.payback.title': 'Wieder drin nach',
    'help.payback.body':
      'Wie lange es dauert, bis dein eingesetztes Startkapital wieder eingespielt ist.\n\nGerechnet als Startinvestition geteilt durch den Gewinn pro Monat. Bei 500.000 ₺ Investition und 50.000 ₺ Gewinn im Monat sind das 10 Monate. Machst du Verlust, wird die Investition nie zurückverdient, dann steht hier nichts.',

    'help.fees.title': 'Gebühren vom Umsatz',
    'help.fees.body':
      'Kosten, die als fester Anteil vom Umsatz abgehen und mit jedem Verkauf mitwachsen.\n\nTypisch sind Lieferdienst-Provision (oft 25 bis 30 %), Kartenzahlung (1 bis 3 %), Franchise-Gebühren oder eine Pacht, die am Umsatz hängt. Alle Anteile hier werden zusammengezählt und vom Umsatz abgezogen.',

    'help.variable.title': 'Variable Kosten',
    'help.variable.body':
      'Kosten, die mit dem Betrieb mitlaufen, aber nicht als Zutat je Produkt gerechnet sind.\n\nDer Bezug sagt, worauf sich der Betrag bezieht: "pro Tag" für Dinge wie Salat und Soßen, die du täglich einkaufst. "je Stück" für Dinge, die an jedem verkauften Produkt hängen, etwa Verpackung. "pro Monat" für regelmäßige Posten wie Reinigung.\n\nAlles, was du hier als "je Stück" oder "pro Tag" einträgst, wächst mit der Auslastung mit.',

    'print.report': 'Profitrechnung vom {date}',
    'print.rate': 'Kurs 1 € = {rate} ₺',
    'print.openDays': '{days} Öffnungstage im Monat',
    'print.load': 'Auslastung {pct}',
    'print.assumptions': 'Annahmen',
    'print.products': 'Produkte',
    'print.ingredients': 'Zutaten je Stück',
    'print.grossPerDay': 'Rohertrag/Tag',
    'print.fixedMonth': 'Fixkosten pro Monat',
    'print.variableMonth': 'Variable Kosten',
    'print.staffMonth': 'Personal pro Monat',
    'print.investTitle': 'Startinvestition',
    'print.inclSurcharge': 'inkl. {pct} % Nebenkosten',
    'print.beSentence':
      'Der Laden trägt sich ab {revenue} Umsatz pro Tag. Geplant sind {plan}, das sind {pct} {side} der Nulllinie. Rohmarge {gross}, Umsatzrendite {margin}.',
    'print.beQty': 'Das entspricht rund {qty} {name} am Tag.',
    'print.above': 'über',
    'print.below': 'unter',
    'print.investSentence': 'Startinvestition {sum}, nach {months} Monaten wieder eingespielt.',
    'print.investNever': 'Startinvestition {sum}, wird bei diesem Ergebnis nicht zurückverdient.',
    'print.beNoRevenue': 'Kein Umsatz geplant, deshalb lässt sich keine Nulllinie berechnen.',
    'print.beImpossible':
      'Nicht erreichbar, der Deckungsbeitrag ist nicht positiv. Kein noch so hoher Umsatz trägt die Fixkosten.',
    'print.foot':
      'Alle Beträge in {currency}, gerechnet zum Kurs 1 € = {rate} ₺. Gewinn vor Steuern. Eigene Planung, keine Steuerberatung.',
    'print.currencyTRY': 'türkischer Lira',
    'print.currencyEUR': 'Euro',

    'file.saved': 'Datei gespeichert',
    'file.error': 'Die Datei passt nicht zum Profitrechner. Nichts wurde geändert.',
    'file.confirm': 'Die geladene Datei ersetzt deine jetzigen Eingaben. Fortfahren?',

    'cat.food': 'Speisen',
    'cat.drinks': 'Getränke',
    'cat.shop': 'Laden',
    'cat.admin': 'Verwaltung',
    'cat.goods': 'Wareneinsatz',
    'cat.kitchen': 'Küche',
    'cat.fitout': 'Einrichtung',
  },

  tr: {
    'app.title': 'Kâr Hesaplayıcı',
    'app.claim': 'Kira sözleşmesini imzalamadan önce dükkânın kendini taşıyıp taşımadığını hesapla.',
    'app.print': 'PDF olarak kaydet',
    'app.save': 'Dosyaya kaydet',
    'app.open': 'Dosya yükle',
    'app.foot':
      'Vergi öncesi kâr. Her şey lira üzerinden hesaplanır, euro karşılığı senin kurunu izler. Girdilerin bu tarayıcıda kalır.',

    'lang.de': 'Almanca',
    'lang.tr': 'Türkçe',

    'frame.title': 'Çerçeve',
    'frame.business': 'İşletme',
    'frame.businessPlaceholder': 'Dükkânın adı',
    'frame.rate': 'Kur: 1 € karşılığı',
    'frame.openDays': 'Açık gün/ay',
    'frame.display': 'Gösterim',
    'frame.displayTRY': 'Lira ₺',
    'frame.displayEUR': 'Euro €',
    'frame.rateNote': '1 € = {rate} ₺',
    'frame.reset': 'Örnek değerlere döndür',
    'frame.resetConfirm': 'Tüm girdiler örnek değerlerle değiştirilsin mi?',

    'products.title': 'Ne satıyorsun',
    'products.hint':
      'Fiyat, malzeme maliyeti ve açık gün başına tahmini adet. Adet başına maliyeti kendin yazabilir ya da malzemelerden hesaplatabilirsin.',
    'products.name': 'Ürün',
    'products.price': 'Satış',
    'products.cost': 'Maliyet/ad.',
    'products.qty': 'Adet/gün',
    'products.profit': 'Kâr/gün',
    'products.add': 'Ürün',
    'products.placeholder': 'örn. Döner',
    'products.recipe': 'Malzemeler',
    'products.recipeShow': 'Malzemeleri göster',
    'products.recipeUse': 'Malzemelerden hesapla',
    'products.recipeFrom': 'Malzemelerden hesaplandı',
    'products.manual': 'Maliyeti bunun yerine elle gir',
    'products.revenueTitle': '{value} maliyet öncesi ciro',

    'recipe.ingredient': 'Malzeme',
    'recipe.packQty': 'Miktar',
    'recipe.unit': 'Birim',
    'recipe.packPrice': 'Alış',
    'recipe.perUnit': 'Birim başına adet',
    'recipe.cost': 'Maliyet/ad.',
    'recipe.add': 'Malzeme',
    'recipe.placeholder': 'örn. Tavuk eti',
    'recipe.note': 'Birim ({unit}) başına {price}, {count} adete yetiyor',
    'recipe.noteMissing': 'Alış miktarı ve birim başına adet eksik',
    'recipe.total': '{name} başına malzeme',
    'recipe.totalFallback': 'adet',
    'recipe.unitPick': 'Birim seç',
    'recipe.unitCustomLabel': 'Kendi birimim',
    'recipe.unit.kg': 'kg',
    'recipe.unit.g': 'g',
    'recipe.unit.l': 'l',
    'recipe.unit.ml': 'ml',
    'recipe.unit.piece': 'adet',
    'recipe.unit.pack': 'paket',
    'recipe.unit.portion': 'porsiyon',
    'recipe.unit.custom': 'Kendi birimim…',

    'fixed.title': 'Sabit giderler',
    'fixed.hint': 'Ne kadar satarsan sat, her ay ödenir.',
    'fixed.add': 'Gider kalemi',
    'fixed.placeholder': 'örn. Kira',

    'variable.title': 'Değişken giderler',
    'variable.hint':
      'Ürün başına malzeme olarak tutmak istemediğin sarf ve malzeme. Dayanak, tutarın neye göre sayıldığını söyler.',
    'variable.add': 'Gider kalemi',
    'variable.placeholder': 'örn. Salata ve soslar',
    'variable.basis': 'Dayanak',
    'variable.basisDay': 'günlük',
    'variable.basisMonth': 'aylık',
    'variable.basisUnit': 'adet başına',
    'variable.basisUnitNote': 'tüm ürünlerde satılan adet başına',
    'variable.perDay': 'günlük toplam',

    'fees.title': 'Cirodan kesintiler',
    'fees.hint':
      'Cironun yüzdesi olarak giden her şey: kurye komisyonu, kart ödemesi, franchise, cirodan kira.',
    'fees.add': 'Kesinti',
    'fees.placeholder': 'örn. Kart ödemesi',
    'fees.share': 'Oran',
    'fees.amount': 'günlük',
    'fees.total': 'toplam',

    'staff.title': 'Personel',
    'staff.hint':
      'Kişi ve ay başına brüt ücret. Yan maliyetler (SGK, kesintiler) üstüne eklenir.',
    'staff.role': 'Görev',
    'staff.count': 'Sayı',
    'staff.wage': 'Brüt/ay',
    'staff.surcharge': 'Yan maliyet',
    'staff.cost': 'Aylık maliyet',
    'staff.add': 'Kişi',
    'staff.placeholder': 'örn. Usta',
    'staff.modePercent': 'Ücretin yüzdesi olarak',
    'staff.modeAmount': 'Kişi ve ay başına sabit tutar',
    'staff.ofWhich': 'bunun {amount} yan maliyet',

    'invest.title': 'Başlangıç yatırımı',
    'invest.hint': 'Açılıştan önce, tek seferlik.',
    'invest.add': 'Yatırım',
    'invest.placeholder': 'örn. Döner ocağı',

    'list.sum': 'Toplam',
    'list.addCategory': 'Kategori',
    'list.categoryPlaceholder': 'Kategori adı',
    'list.categoryRemove': 'Kategoriyi kaldır',
    'list.uncategorized': 'Kategorisiz',
    'list.drag': 'Taşımak için sürükle ya da ok tuşlarıyla oynat',
    'list.remove': '{name} kaldır',
    'list.removeFallback': 'Kalem',

    'result.profitDay': 'Günlük kâr',
    'result.lossDay': 'Günlük zarar',
    'result.perMonthYear': 'ayda {month}, yılda {year}',
    'result.ledger': 'Hesap',
    'result.perDay': 'günlük',
    'result.perMonth': 'aylık',
    'result.perYear': 'yıllık',
    'result.revenue': 'Ciro',
    'result.share': 'Pay',
    'result.shareTitle': 'Cirodaki payı',
    'result.material': 'Malzeme gideri',
    'result.variable': 'Değişken giderler',
    'result.fees': 'Kesintiler',
    'result.contribution': 'Katkı payı',
    'result.fixed': 'Sabit giderler',
    'result.staff': 'Personel',
    'result.profit': 'Vergi öncesi kâr',
    'result.margin': 'Ciro kârlılığı',
    'result.grossMargin': 'Brüt marj',
    'result.investment': 'Yatırım',
    'result.payback': 'Geri dönüş',
    'result.paybackMonths': '{months} ay',
    'result.paybackNever': 'henüz yok',

    'be.title': 'Başabaş noktası',
    'be.hint': 'Buradan sonra dükkân kendini taşır.',
    'be.plan': 'Plan',
    'be.line': 'Başabaş',
    'be.perDay': '/gün',
    'be.needQty': 'Planlanan {planned} yerine günde yaklaşık {qty} {name} gerekiyor, ürün dağılımı aynı kalırsa.',
    'be.above':
      'Plan, başabaş noktasının {pct} üzerinde. İşler bu kadar düşene kadar zarar etmezsin.',
    'be.below': 'Plan, başabaş noktasının {pct} altında. Dükkân böyle zarar eder.',
    'be.noRevenue':
      'Henüz ciro planlanmadı. Yukarıya fiyat ve adet gir, dükkânın kendini ne zaman taşıdığı burada görünsün.',
    'be.impossible':
      'Ulaşılamaz: Her satış kazandırdığından fazlasına mal oluyor. Sınırsız ciro bile sabit giderleri karşılamaz. Satış fiyatları ya da malzeme maliyetleri değişmeli.',

    'scenario.title': 'İşler farklı giderse',
    'scenario.hint': 'Doluluğu kaydır. Tüm adetler birlikte ölçeklenir, sonuç anında yeniden hesaplanır.',
    'scenario.load': 'Plana göre doluluk yüzdesi',
    'scenario.row': 'Aylık kâr',
    'scenario.head': 'Doluluk',

    'bars.title': 'Dükkânı ne taşıyor',
    'bars.hint': 'Sabit giderlerden önce, ürün ve gün başına brüt kazanç.',
    'bars.unnamed': 'Adsız',
    'bars.revenueShort': 'Günlük {value} ciro',

    'help.open': 'Bu ne demek?',
    'help.close': 'Kapat',

    'help.be.title': 'Başabaş noktası',
    'help.be.body':
      'Başabaş noktası, ne kâr ne zarar ettiğin cirodur. Altında para kaybedersin, üstünde kazanırsın.\n\nHesap şöyle işler: Satılan her dönerden malzeme, değişken giderler ve kesintiler düştükten sonra bir pay kalır, buna katkı payı denir. Bu pay önce kirayı, elektriği ve maaşları ödemek zorundadır. Tam yettiği anda başabaş noktasına ulaşılır.\n\nFormül: Günlük sabit giderler bölü brüt marj. Günde 4.438 ₺ sabit gider ve %31 brüt marj ile günde yaklaşık 14.300 ₺ ciro gerekir.',

    'help.scenario.title': 'İşler farklı giderse',
    'help.scenario.body':
      'Adetlerin bir tahmindir. Bu kaydırıcı, sonucunun buna ne kadar duyarlı olduğunu gösterir.\n\n%100 demek: tam planladığın kadar. %60 demek: planlanan 100 müşteriden sadece 60 tanesi geliyor.\n\nAsıl önemli olan alttaki tablo: Kimse gelmese bile sabit giderler işlemeye devam eder. Bu yüzden kâr, cirodan çok daha hızlı düşer. Dükkân %80 doluluğta zarara geçiyorsa, plan fazla dardır.\n\nMalzeme gideri de birlikte ölçeklenir: Daha az satarsan daha az malzeme alırsın, maliyet aynı oranda düşer. "Adet başına" hesaplanan değişken giderler için de aynısı geçerlidir. Sadece kira, yan giderler ve maaşlar sabit kalır, ne kadar sattığından bağımsız.',

    'help.margin.title': 'Ciro kârlılığı',
    'help.margin.body':
      'Tüm giderlerden sonra her bir lira cirodan kâr olarak ne kadar kaldığı.\n\n%10 ciro kârlılığında 100 ₺ cirodan sana 10 ₺ kâr kalır. Yeme içme sektöründe %5 ile %15 arası olağan sayılır. Değer eksiyse zarar ediyorsun.',

    'help.grossMargin.title': 'Brüt marj',
    'help.grossMargin.body':
      'Sadece malzeme, değişken giderler ve kesintiler düşüldükten sonra her bir lira cirodan ne kaldığı. Kira ve maaşlar burada henüz düşülmemiştir.\n\n%60 brüt marjda 100 ₺ cirodan 60 ₺ kalır; bununla sabit giderler karşılanır ve kâr edilir. Ne kadar yüksekse, başabaş noktasına o kadar çabuk ulaşırsın.',

    'help.contribution.title': 'Katkı payı',
    'help.contribution.body':
      'Malzeme, değişken giderler ve kesintilerden sonra sabit giderleri karşılamak üzere kalan tutar.\n\nÖrnek: 150 ₺ satılan ve 115 ₺ malzemesi olan bir döner 35 ₺ katkı payı bırakır. 120 adet satarsan günde 4.200 ₺ eder. Ancak bundan kira, elektrik ve maaşlar ödendikten sonra kâr başlar.',

    'help.payback.title': 'Geri dönüş süresi',
    'help.payback.body':
      'Koyduğun başlangıç sermayesinin kendini kaç ayda çıkardığı.\n\nBaşlangıç yatırımı bölü aylık kâr olarak hesaplanır. 500.000 ₺ yatırım ve ayda 50.000 ₺ kâr ile bu 10 ay eder. Zarar ediyorsan yatırım hiç geri dönmez, o zaman burada bir şey yazmaz.',

    'help.fees.title': 'Cirodan kesintiler',
    'help.fees.body':
      'Cironun sabit bir yüzdesi olarak giden ve her satışla birlikte büyüyen giderler.\n\nTipik olanlar: kurye komisyonu (çoğu zaman %25 ile %30), kart ödemesi (%1 ile %3), franchise bedeli ya da ciroya bağlı kira. Buradaki tüm oranlar toplanır ve cirodan düşülür.',

    'help.variable.title': 'Değişken giderler',
    'help.variable.body':
      'İşletmeyle birlikte işleyen, ama ürün başına malzeme olarak hesaplanmayan giderler.\n\nDayanak, tutarın neye göre sayıldığını söyler: Her gün aldığın salata ve sos gibi şeyler için "günlük". Ambalaj gibi satılan her ürüne bağlı şeyler için "adet başına". Temizlik gibi düzenli kalemler için "aylık".\n\nBurada "adet başına" ya da "günlük" olarak girdiğin her şey doluluk ile birlikte büyür.',

    'print.report': '{date} tarihli kâr hesabı',
    'print.rate': 'Kur 1 € = {rate} ₺',
    'print.openDays': 'Ayda {days} açık gün',
    'print.load': 'Doluluk {pct}',
    'print.assumptions': 'Varsayımlar',
    'print.products': 'Ürünler',
    'print.ingredients': 'Adet başına malzeme',
    'print.grossPerDay': 'Brüt kazanç/gün',
    'print.fixedMonth': 'Aylık sabit giderler',
    'print.variableMonth': 'Değişken giderler',
    'print.staffMonth': 'Aylık personel',
    'print.investTitle': 'Başlangıç yatırımı',
    'print.inclSurcharge': '%{pct} yan maliyet dâhil',
    'print.beSentence':
      'Dükkân günde {revenue} cirodan sonra kendini taşır. Plan {plan}, yani başabaş noktasının {pct} {side}. Brüt marj {gross}, ciro kârlılığı {margin}.',
    'print.beQty': 'Bu, günde yaklaşık {qty} {name} demek.',
    'print.above': 'üzerinde',
    'print.below': 'altında',
    'print.investSentence': 'Başlangıç yatırımı {sum}, {months} ayda kendini çıkarır.',
    'print.investNever': 'Başlangıç yatırımı {sum}, bu sonuçla geri dönmez.',
    'print.beNoRevenue': 'Ciro planlanmadı, bu yüzden başabaş noktası hesaplanamaz.',
    'print.beImpossible':
      'Ulaşılamaz, katkı payı pozitif değil. Ne kadar yüksek olursa olsun ciro sabit giderleri karşılamaz.',
    'print.foot':
      'Tüm tutarlar {currency}, 1 € = {rate} ₺ kuruyla hesaplandı. Vergi öncesi kâr. Kendi planlaman, mali müşavirlik değildir.',
    'print.currencyTRY': 'Türk lirası',
    'print.currencyEUR': 'euro',

    'file.saved': 'Dosya kaydedildi',
    'file.error': 'Dosya kâr hesaplayıcıya uymuyor. Hiçbir şey değişmedi.',
    'file.confirm': 'Yüklenen dosya mevcut girdilerinin yerine geçer. Devam edilsin mi?',

    'cat.food': 'Yemekler',
    'cat.drinks': 'İçecekler',
    'cat.shop': 'Dükkân',
    'cat.admin': 'İdari',
    'cat.goods': 'Malzeme',
    'cat.kitchen': 'Mutfak',
    'cat.fitout': 'Donanım',
  },
}

export const LANGS = ['de', 'tr']

export const LangContext = createContext('de')

/** Türkischer Browser startet auf Türkisch, sonst Deutsch. */
export function detectLang() {
  const wanted = (navigator.languages ?? [navigator.language ?? 'de']).map((l) =>
    String(l).slice(0, 2).toLowerCase(),
  )
  return wanted.find((l) => LANGS.includes(l)) ?? 'de'
}

export function translate(lang, key, vars) {
  const table = dict[lang] ?? dict.de
  // Fällt auf Deutsch zurück, wenn eine türkische Zeile fehlt, statt den Schlüssel zu zeigen.
  let text = table[key] ?? dict.de[key]
  if (text === undefined) {
    if (import.meta.env?.DEV) console.warn(`[i18n] Kein Text für "${key}"`)
    return key
  }
  if (vars) {
    for (const [name, value] of Object.entries(vars)) {
      text = text.replaceAll(`{${name}}`, String(value))
    }
  }
  return text
}

export function useT() {
  const lang = useContext(LangContext)
  const t = (key, vars) => translate(lang, key, vars)
  t.lang = lang
  t.locale = lang === 'tr' ? 'tr-TR' : 'de-DE'
  return t
}
