import { Fragment, useState } from 'react'

import { useT } from '../lib/i18n.js'
import { emptyGroup } from '../lib/defaults.js'
import { itemsOf, moveGroup, moveItem, nudgeItem, removeGroup } from '../lib/reorder.js'

/**
 * Gruppierte, sortierbare Liste. Trägt Produkte, Fixkosten, variable Kosten und
 * Investitionen, die sich nur in ihren Zeilen unterscheiden.
 *
 * Gezogen wird am Anfasser; dieselbe Bewegung geht mit den Pfeiltasten, wenn der
 * Anfasser den Fokus hat.
 */
export default function SortableList({
  items,
  groups,
  onItems,
  onGroups,
  renderItem,
  head,
  gridClass,
  subtotal,
  onAdd,
  addLabel,
}) {
  const t = useT()
  const [dragId, setDragId] = useState(null)
  const [ziel, setZiel] = useState(null)

  const drop = () => {
    if (dragId && ziel) onItems(moveItem(items, dragId, ziel.groupId, ziel.beforeId))
    setDragId(null)
    setZiel(null)
  }

  const zeilen = (groupId) => {
    const drin = itemsOf(items, groupId)
    return drin.map((item, index) => {
      const naechster = drin[index + 1]
      const zielHier = ziel?.beforeId === item.id
      return (
        <div
          key={item.id}
          className={`grid__row ${dragId === item.id ? 'is-dragging' : ''} ${zielHier ? 'is-drop' : ''}`}
          onDragOver={(e) => {
            if (!dragId) return
            e.preventDefault()
            const r = e.currentTarget.getBoundingClientRect()
            const obereHaelfte = e.clientY < r.top + r.height / 2
            setZiel({
              groupId,
              beforeId: obereHaelfte ? item.id : (naechster?.id ?? null),
            })
          }}
          onDrop={(e) => {
            e.preventDefault()
            drop()
          }}
        >
          <Handle
            onDragStart={(e) => {
              setDragId(item.id)
              e.dataTransfer.effectAllowed = 'move'
              e.dataTransfer.setData('text/plain', item.id)
              // Die ganze Zeile als Schleppbild, nicht nur der Anfasser.
              const row = e.currentTarget.closest('.grid__row')
              if (row) e.dataTransfer.setDragImage(row, 12, row.offsetHeight / 2)
            }}
            onDragEnd={() => {
              setDragId(null)
              setZiel(null)
            }}
            onNudge={(richtung) => onItems(nudgeItem(items, groups, item.id, richtung))}
          />
          {renderItem(item)}
        </div>
      )
    })
  }

  const gruppenBlock = (group) => {
    const drin = itemsOf(items, group?.id ?? null)
    if (!group && drin.length === 0) return null

    return (
      <Fragment key={group?.id ?? 'lose'}>
        {group && (
          <GroupHead
            group={group}
            groups={groups}
            onGroups={onGroups}
            onRename={(name) =>
              onGroups(groups.map((g) => (g.id === group.id ? { ...g, name } : g)))
            }
            onRemove={() => {
              const next = removeGroup(items, groups, group.id)
              onItems(next.items)
              onGroups(next.groups)
            }}
            summe={subtotal?.(drin)}
          />
        )}
        {!group && drin.length > 0 && groups.length > 0 && (
          <p className="group__head group__head--plain">{t('list.uncategorized')}</p>
        )}

        <div
          className={`grid ${gridClass} ${drin.length === 0 ? 'grid--empty' : ''}`}
          onDragOver={(e) => {
            if (!dragId || drin.length > 0) return
            e.preventDefault()
            setZiel({ groupId: group?.id ?? null, beforeId: null })
          }}
          onDrop={(e) => {
            e.preventDefault()
            drop()
          }}
        >
          {head}
          {zeilen(group?.id ?? null)}
        </div>

        {onAdd && (
          <button type="button" className="add add--row" onClick={() => onAdd(group?.id ?? null)}>
            + {addLabel}
          </button>
        )}
      </Fragment>
    )
  }

  return (
    <div className="sortable">
      {gruppenBlock(null)}
      {groups.map((g) => gruppenBlock(g))}

      <button
        type="button"
        className="add add--group"
        onClick={() => onGroups([...groups, emptyGroup('')])}
      >
        + {t('list.addCategory')}
      </button>
    </div>
  )
}

function Handle({ onDragStart, onDragEnd, onNudge }) {
  const t = useT()
  return (
    <button
      type="button"
      className="handle"
      draggable
      aria-label={t('list.drag')}
      title={t('list.drag')}
      onDragStart={onDragStart}
      onDragEnd={onDragEnd}
      onKeyDown={(e) => {
        if (e.key === 'ArrowUp' || e.key === 'ArrowDown') {
          e.preventDefault()
          onNudge(e.key === 'ArrowUp' ? -1 : +1)
        }
      }}
    >
      <svg viewBox="0 0 8 14" aria-hidden="true" focusable="false">
        <circle cx="2" cy="2" r="1" />
        <circle cx="6" cy="2" r="1" />
        <circle cx="2" cy="7" r="1" />
        <circle cx="6" cy="7" r="1" />
        <circle cx="2" cy="12" r="1" />
        <circle cx="6" cy="12" r="1" />
      </svg>
    </button>
  )
}

function GroupHead({ group, groups, onGroups, onRename, onRemove, summe }) {
  const t = useT()
  return (
    <div className="group__head">
      <div className="group__moves">
        <button
          type="button"
          className="group__move"
          aria-label="↑"
          onClick={() => onGroups(moveGroup(groups, group.id, -1))}
        >
          ↑
        </button>
        <button
          type="button"
          className="group__move"
          aria-label="↓"
          onClick={() => onGroups(moveGroup(groups, group.id, +1))}
        >
          ↓
        </button>
      </div>
      <input
        type="text"
        className="group__name"
        value={group.name}
        placeholder={t('list.categoryPlaceholder')}
        aria-label={t('list.categoryPlaceholder')}
        onChange={(e) => onRename(e.target.value)}
      />
      {summe && <span className="group__sum">{summe}</span>}
      <button
        type="button"
        className="group__remove"
        aria-label={t('list.categoryRemove')}
        title={t('list.categoryRemove')}
        onClick={onRemove}
      >
        ×
      </button>
    </div>
  )
}
