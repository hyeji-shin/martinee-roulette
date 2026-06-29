import { useEffect, useRef, useState } from 'react'

const LOCK_SECONDS = 5

export default function PrizeResultModal({ prize, onClose }) {
  const [remaining, setRemaining] = useState(LOCK_SECONDS)
  const intervalRef = useRef(null)

  useEffect(() => {
    setRemaining(LOCK_SECONDS)

    intervalRef.current = setInterval(() => {
      setRemaining(prev => {
        if (prev <= 1) {
          clearInterval(intervalRef.current)
          return 0
        }
        return prev - 1
      })
    }, 1000)

    return () => clearInterval(intervalRef.current)
  }, [prize])

  const progress = ((LOCK_SECONDS - remaining) / LOCK_SECONDS) * 100

  return (
    <div className="modal-overlay" role="dialog" aria-modal="true" aria-label="당첨 결과">
      <div className="modal-card">
        <div className="modal-emoji" role="img" aria-label="축하">🎉</div>

        <p className="modal-label">축하합니다!</p>
        <h2 className="modal-congrats">당첨되셨습니다</h2>
        <p className="modal-prize-label">당첨 상품</p>

        <p className="modal-prize-name">{prize.name}</p>

        <div className="modal-timer" aria-live="polite">
          <div className="modal-timer-bar-bg">
            <div
              className="modal-timer-bar"
              style={{ width: `${progress}%` }}
            />
          </div>
          {remaining > 0 ? (
            <p className="modal-timer-text">{remaining}초 후 다시 참여 가능합니다</p>
          ) : (
            <p className="modal-timer-text">다시 참여할 수 있습니다</p>
          )}
        </div>

        <button
          className="modal-action-btn"
          onClick={onClose}
          disabled={remaining > 0}
          aria-disabled={remaining > 0}
        >
          {remaining > 0 ? `${remaining}초 대기 중...` : '🔄 다시 돌리기'}
        </button>
      </div>
    </div>
  )
}
