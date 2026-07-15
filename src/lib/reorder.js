/**
 * Umsortieren von Posten über Kategorien hinweg.
 *
 * Die Anzeigereihenfolge ist die Array-Reihenfolge, gefiltert nach Kategorie.
 * Verschieben heißt deshalb: Posten an der Zielstelle im Array neu einsetzen und
 * dabei seine Kategorie auf die des Ziels setzen.
 */

/** Posten einer Kategorie in Anzeigereihenfolge. `null` sind die ohne Kategorie. */
export function itemsOf(items, groupId) {
  return items.filter((i) => (i.groupId ?? null) === groupId)
}

/**
 * Setzt `dragId` unmittelbar vor `beforeId` ein. Ist `beforeId` null, landet der
 * Posten am Ende der Zielkategorie.
 */
export function moveItem(items, dragId, targetGroupId, beforeId = null) {
  const gezogen = items.find((i) => i.id === dragId)
  if (!gezogen) return items
  if (dragId === beforeId) return items

  const ohne = items.filter((i) => i.id !== dragId)
  const neu = { ...gezogen, groupId: targetGroupId ?? null }

  if (beforeId) {
    const stelle = ohne.findIndex((i) => i.id === beforeId)
    if (stelle >= 0) return [...ohne.slice(0, stelle), neu, ...ohne.slice(stelle)]
  }

  // Ans Ende der Zielkategorie: hinter den letzten Posten derselben Kategorie.
  const letzter = ohne.map((i) => (i.groupId ?? null) === (targetGroupId ?? null)).lastIndexOf(true)
  if (letzter >= 0) return [...ohne.slice(0, letzter + 1), neu, ...ohne.slice(letzter + 1)]
  return [...ohne, neu]
}

/**
 * Verschiebt einen Posten um einen Platz nach oben oder unten, quer über
 * Kategoriegrenzen. Das ist der Tastaturweg zum Ziehen.
 */
export function nudgeItem(items, groups, id, richtung) {
  const item = items.find((i) => i.id === id)
  if (!item) return items

  const reihenfolge = anzeigeReihenfolge(items, groups)
  const stelle = reihenfolge.findIndex((i) => i.id === id)
  const ziel = stelle + richtung
  if (ziel < 0 || ziel >= reihenfolge.length) return items

  const nachbar = reihenfolge[ziel]
  const eigeneGruppe = item.groupId ?? null
  const nachbarGruppe = nachbar.groupId ?? null

  // Über eine Kategoriegrenze zählt der Schritt als Wechsel der Kategorie, ohne
  // den Nachbarn zu überspringen. Sonst wäre der erste Platz einer Kategorie
  // von oben kommend nie erreichbar.
  if (nachbarGruppe !== eigeneGruppe) {
    return richtung < 0
      ? moveItem(items, id, nachbarGruppe, null)
      : moveItem(items, id, nachbarGruppe, nachbar.id)
  }

  if (richtung < 0) return moveItem(items, id, nachbarGruppe, nachbar.id)

  const dahinter = reihenfolge[ziel + 1]
  const gleicheGruppe = dahinter && (dahinter.groupId ?? null) === nachbarGruppe
  return moveItem(items, id, nachbarGruppe, gleicheGruppe ? dahinter.id : null)
}

/** Alle Posten in der Reihenfolge, in der sie auf dem Schirm stehen. */
export function anzeigeReihenfolge(items, groups) {
  const bereiche = [null, ...groups.map((g) => g.id)]
  return bereiche.flatMap((gid) => itemsOf(items, gid))
}

/** Kategorie entfernen: ihre Posten bleiben, sie rutschen nur unter "Ohne Kategorie". */
export function removeGroup(items, groups, groupId) {
  return {
    groups: groups.filter((g) => g.id !== groupId),
    items: items.map((i) => (i.groupId === groupId ? { ...i, groupId: null } : i)),
  }
}

export function moveGroup(groups, id, richtung) {
  const stelle = groups.findIndex((g) => g.id === id)
  const ziel = stelle + richtung
  if (stelle < 0 || ziel < 0 || ziel >= groups.length) return groups
  const kopie = [...groups]
  const [raus] = kopie.splice(stelle, 1)
  kopie.splice(ziel, 0, raus)
  return kopie
}
