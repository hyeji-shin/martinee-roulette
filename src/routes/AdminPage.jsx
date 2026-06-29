import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import PrizeForm from '../components/PrizeForm'
import PrizeList from '../components/PrizeList'
import { loadPrizes, savePrizes, resetPrizes } from '../utils/storage'

function generateId() {
  return `prize-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`
}

export default function AdminPage() {
  const [prizes, setPrizes] = useState([])

  useEffect(() => {
    setPrizes(loadPrizes())
  }, [])

  function persist(updated) {
    setPrizes(updated)
    savePrizes(updated)
  }

  function handleAdd({ name, weight }) {
    persist([...prizes, { id: generateId(), name, weight }])
  }

  function handleUpdate(id, fields) {
    persist(prizes.map(p => p.id === id ? { ...p, ...fields } : p))
  }

  function handleDelete(id) {
    persist(prizes.filter(p => p.id !== id))
  }

  function handleReset() {
    if (!window.confirm('샘플 데이터로 초기화하시겠습니까? 현재 상품 목록이 모두 삭제됩니다.')) return
    setPrizes(resetPrizes())
  }

  const totalWeight = prizes.reduce((s, p) => s + (Number(p.weight) > 0 ? Number(p.weight) : 0), 0)

  return (
    <div className="admin-page">
      <div className="admin-header">
        <h1 className="admin-title">상품 관리</h1>
        <p className="admin-subtitle">상품 목록과 당첨 확률을 관리합니다. 변경사항은 즉시 저장됩니다.</p>
        <p className="admin-sql">-- INSERT INTO prizes (name, weight) VALUES (?, ?)</p>
      </div>

      {/* Add form */}
      <div className="admin-section">
        <div className="admin-section-header">
          <span className="admin-section-title">상품 추가</span>
        </div>
        <div className="admin-section-body">
          <PrizeForm onAdd={handleAdd} />
        </div>
      </div>

      {/* Prize list */}
      <div className="admin-section">
        <div className="admin-section-header">
          <span className="admin-section-title">
            등록된 상품 ({prizes.length}개)
          </span>
        </div>
        <PrizeList
          prizes={prizes}
          onUpdate={handleUpdate}
          onDelete={handleDelete}
        />
      </div>

      {/* Footer actions */}
      <div className="admin-footer">
        <p className="total-weight-info">
          총 가중치 합계: <strong>{totalWeight}</strong>
          {prizes.length > 0 && totalWeight === 0 && (
            <span style={{ color: 'var(--danger)', marginLeft: 8 }}>⚠ 유효한 가중치가 없습니다</span>
          )}
        </p>
        <div style={{ display: 'flex', gap: 10 }}>
          <button className="reset-btn" onClick={handleReset}>초기화</button>
          <Link to="/">
            <button className="go-roulette-btn">룰렛 페이지로 →</button>
          </Link>
        </div>
      </div>
    </div>
  )
}
