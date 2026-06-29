import { useState } from 'react'
import { calcProbability } from '../utils/weightedRandom'

export default function PrizeList({ prizes, onUpdate, onDelete }) {
  // Track which row is being edited: { id, name, weight }
  const [editing, setEditing] = useState(null)

  function startEdit(prize) {
    setEditing({ id: prize.id, name: prize.name, weight: String(prize.weight) })
  }

  function saveEdit() {
    if (!editing) return
    const w = Number(editing.weight)
    if (!editing.name.trim() || isNaN(w) || w <= 0) return
    onUpdate(editing.id, { name: editing.name.trim(), weight: w })
    setEditing(null)
  }

  function cancelEdit() { setEditing(null) }

  function handleDelete(prize) {
    if (!window.confirm(`"${prize.name}"을(를) 삭제하시겠습니까?`)) return
    onDelete(prize.id)
  }

  if (prizes.length === 0) {
    return <p className="prize-list-empty">등록된 상품이 없습니다. 위에서 상품을 추가해 주세요.</p>
  }

  return (
    <div>
      <div className="prize-list-head">
        <span>상품명</span>
        <span>가중치</span>
        <span style={{ textAlign: 'center' }}>당첨 확률</span>
        <span className="col-actions">관리</span>
      </div>

      {prizes.map(prize => {
        const isEditing = editing?.id === prize.id
        const prob = calcProbability(prize, prizes)

        return (
          <div key={prize.id} className="prize-row">
            {/* Name */}
            {isEditing ? (
              <input
                className="prize-row-input"
                value={editing.name}
                onChange={e => setEditing(v => ({ ...v, name: e.target.value }))}
                onKeyDown={e => { if (e.key === 'Enter') saveEdit(); if (e.key === 'Escape') cancelEdit() }}
                autoFocus
              />
            ) : (
              <span style={{ fontSize: '14px', fontWeight: 500 }}>{prize.name}</span>
            )}

            {/* Weight */}
            {isEditing ? (
              <input
                className="prize-row-input"
                type="number"
                min="1"
                value={editing.weight}
                onChange={e => setEditing(v => ({ ...v, weight: e.target.value }))}
                onKeyDown={e => { if (e.key === 'Enter') saveEdit(); if (e.key === 'Escape') cancelEdit() }}
              />
            ) : (
              <span style={{ fontSize: '14px', color: 'var(--text-sub)', textAlign: 'left' }}>
                {prize.weight}
              </span>
            )}

            {/* Probability */}
            <span className={`prize-probability${Number(prob) === 0 ? ' zero' : ''}`}>
              {prob}%
            </span>

            {/* Actions */}
            <div className="row-actions">
              {isEditing ? (
                <>
                  <button className="icon-btn save" onClick={saveEdit} title="저장">✓</button>
                  <button className="icon-btn delete" onClick={cancelEdit} title="취소">✕</button>
                </>
              ) : (
                <>
                  <button className="icon-btn save" onClick={() => startEdit(prize)} title="수정">✏️</button>
                  <button className="icon-btn delete" onClick={() => handleDelete(prize)} title="삭제">🗑</button>
                </>
              )}
            </div>
          </div>
        )
      })}
    </div>
  )
}
