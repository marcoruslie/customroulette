'use client'

import { useState, KeyboardEvent } from 'react'
import { getSegmentColor } from './RouletteWheel'
import styles from './OptionsPanel.module.css'

interface OptionsPanelProps {
  segments: string[]
  onAdd: (val: string) => void
  onRemove: (i: number) => void
  onEdit: (i: number, val: string) => void
  onShuffle: () => void
  onClear: () => void
}

export default function OptionsPanel({
  segments, onAdd, onRemove, onEdit, onShuffle, onClear,
}: OptionsPanelProps) {
  const [input, setInput] = useState('')
  const [editIdx, setEditIdx] = useState<number | null>(null)
  const [editVal, setEditVal] = useState('')

  const handleAdd = () => {
    const val = input.trim()
    if (!val || segments.length >= 20) return
    onAdd(val)
    setInput('')
  }

  const handleKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') handleAdd()
  }

  const startEdit = (i: number) => {
    setEditIdx(i)
    setEditVal(segments[i])
  }

  const saveEdit = () => {
    if (editVal.trim() && editIdx !== null) {
      onEdit(editIdx, editVal.trim())
    }
    setEditIdx(null)
  }

  const cancelEdit = () => setEditIdx(null)

  const handleEditKey = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') saveEdit()
    if (e.key === 'Escape') cancelEdit()
  }

  return (
    <div className={styles.panel}>
      {/* Add section */}
      <div className={styles.card}>
        <p className={styles.label}>ADD OPTION</p>
        <div className={styles.addRow}>
          <input
            className={styles.input}
            value={input}
            onChange={e => setInput(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="Type option..."
            maxLength={30}
          />
          <button
            className={styles.addBtn}
            onClick={handleAdd}
            disabled={!input.trim() || segments.length >= 20}
          >
            +
          </button>
        </div>
        <p className={styles.count}>{segments.length}/20 options</p>
      </div>

      {/* List section */}
      <div className={styles.card}>
        <div className={styles.listHeader}>
          <p className={styles.label}>OPTIONS</p>
          <button className={styles.shuffleBtn} onClick={onShuffle}>
            SHUFFLE
          </button>
        </div>

        <div className={styles.list}>
          {segments.length === 0 && (
            <p className={styles.empty}>No options yet. Add some above!</p>
          )}
          {segments.map((seg, i) => (
            <div key={i} className={styles.listItem}>
              <span
                className={styles.dot}
                style={{
                  background: getSegmentColor(i),
                  boxShadow: `0 0 6px ${getSegmentColor(i)}88`,
                }}
              />
              {editIdx === i ? (
                <>
                  <input
                    className={styles.editInput}
                    value={editVal}
                    onChange={e => setEditVal(e.target.value)}
                    onKeyDown={handleEditKey}
                    autoFocus
                    maxLength={30}
                  />
                  <button className={styles.confirmBtn} onClick={saveEdit}>✓</button>
                  <button className={styles.cancelBtn} onClick={cancelEdit}>✕</button>
                </>
              ) : (
                <>
                  <span className={styles.segLabel}>{seg}</span>
                  <button className={styles.editBtn} onClick={() => startEdit(i)}>✎</button>
                  <button className={styles.removeBtn} onClick={() => onRemove(i)}>×</button>
                </>
              )}
            </div>
          ))}
        </div>
      </div>

      {segments.length > 0 && (
        <button className={styles.clearBtn} onClick={onClear}>
          CLEAR ALL
        </button>
      )}
    </div>
  )
}
