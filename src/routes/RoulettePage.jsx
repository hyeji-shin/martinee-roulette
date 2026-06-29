import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import SlotMachine from '../components/SlotMachine'
import PrizeResultModal from '../components/PrizeResultModal'
import { loadPrizes } from '../utils/storage'
import { getWeightedRandomItem } from '../utils/weightedRandom'

export default function RoulettePage() {
  const [prizes, setPrizes]       = useState([])
  const [spinning, setSpinning]   = useState(false)
  const [winner, setWinner]       = useState(null)
  const [spinTrigger, setSpinTrigger] = useState(0)
  const [showModal, setShowModal] = useState(false)

  useEffect(() => {
    setPrizes(loadPrizes())
  }, [])

  const validPrizes = prizes.filter(p => Number(p.weight) > 0)

  function handleSpin() {
    if (spinning || showModal) return

    const picked = getWeightedRandomItem(prizes)
    if (!picked) return

    setWinner(picked)
    setSpinning(true)
    setSpinTrigger(n => n + 1)
  }

  function handleSpinEnd() {
    setSpinning(false)
    setShowModal(true)
  }

  function handleModalClose() {
    setShowModal(false)
    setWinner(null)
  }

  // ── Empty state ──────────────────────────────────────────
  if (prizes.length === 0) {
    return (
      <div className="roulette-page">
        <div className="empty-state">
          <span className="empty-icon">🎁</span>
          <h2 className="empty-title">등록된 상품이 없습니다</h2>
          <p className="empty-desc">관리자 페이지에서 상품을 추가해 주세요.</p>
          <Link to="/admin">
            <button className="spin-btn">관리자 페이지로 이동</button>
          </Link>
        </div>
      </div>
    )
  }

  // ── No valid weight ──────────────────────────────────────
  if (validPrizes.length === 0) {
    return (
      <div className="roulette-page">
        <div className="empty-state">
          <span className="empty-icon">⚠️</span>
          <h2 className="empty-title">당첨 확률이 설정된 상품이 없습니다</h2>
          <p className="empty-desc">각 상품의 가중치를 1 이상으로 입력해 주세요.</p>
          <Link to="/admin">
            <button className="spin-btn">관리자 페이지로 이동</button>
          </Link>
        </div>
      </div>
    )
  }

  return (
    <div className="roulette-page">
      <div className="roulette-hero">
        <h1 className="roulette-title">행운을 잡아보세요!</h1>
        <p className="roulette-subtitle">버튼을 눌러 당첨 상품을 확인하세요</p>
      </div>

      <SlotMachine
        prizes={validPrizes}
        spinTrigger={spinTrigger}
        winner={winner}
        onSpinEnd={handleSpinEnd}
      />

      <div className="spin-btn-wrap">
        <button
          className={`spin-btn${spinning ? ' spinning' : ''}`}
          onClick={handleSpin}
          disabled={spinning || showModal}
          aria-label={spinning ? '룰렛이 돌아가는 중입니다' : '룰렛 돌리기'}
        >
          <span className="spin-btn-icon">{spinning ? '⏳' : '🎰'}</span>
          {spinning ? '돌아가는 중...' : '룰렛 돌리기'}
        </button>
        <p className="spin-status" aria-live="polite">
          {spinning
            ? '룰렛이 돌아가는 중입니다'
            : `상품 ${validPrizes.length}개 · 버튼을 눌러 시작하세요`}
        </p>
      </div>

      {showModal && winner && (
        <PrizeResultModal prize={winner} onClose={handleModalClose} />
      )}
    </div>
  )
}
