import { useEffect, useRef, useState } from 'react'
import { shuffleArray } from '../utils/weightedRandom'

const ITEM_H = 72    // px — matches CSS --item-h
const VISIBLE = 5
const CENTER = 2     // 0-indexed center of VISIBLE items
const CYCLES = 7     // full shuffled cycles before landing on winner

/**
 * Builds the animation tape:
 *   [CENTER padding items] + [CYCLES × shuffled prizes] + [winner] + [CENTER padding items]
 *
 * The winner's index in the tape = CENTER + CYCLES * prizes.length
 * To center it:  translateY = -(winnerIdx - CENTER) * ITEM_H = -(CYCLES * prizes.length) * ITEM_H
 */
function buildSpinTape(prizes, winner) {
  const tape = []

  // Top padding so the initial position (translateY=0) looks natural
  for (let i = 0; i < CENTER; i++) {
    tape.push({ ...prizes[i % prizes.length], _key: `pad-top-${i}` })
  }

  // Many shuffled cycles
  for (let c = 0; c < CYCLES; c++) {
    shuffleArray(prizes).forEach((p, i) => {
      tape.push({ ...p, _key: `cycle-${c}-${i}` })
    })
  }

  // Winner
  const winnerIdx = tape.length
  tape.push({ ...winner, _key: 'winner' })

  // Bottom padding
  for (let i = 0; i < CENTER; i++) {
    tape.push({ ...prizes[i % prizes.length], _key: `pad-bot-${i}` })
  }

  return { tape, winnerIdx }
}

/**
 * Idle tape: just enough items to fill the visible window, looped from prizes.
 * Center slot (index CENTER) shows prizes[0].
 */
function buildIdleTape(prizes) {
  const tape = []
  for (let i = 0; i < VISIBLE; i++) {
    const idx = ((i - CENTER) % prizes.length + prizes.length) % prizes.length
    tape.push({ ...prizes[idx], _key: `idle-${i}` })
  }
  return tape
}

export default function SlotMachine({ prizes, spinTrigger, winner, onSpinEnd }) {
  const [tape, setTape]               = useState(() => prizes.length ? buildIdleTape(prizes) : [])
  const [translateY, setTranslateY]   = useState(0)
  const [transitioning, setTransitioning] = useState(false)
  const prevTrigger = useRef(spinTrigger)

  // Rebuild idle tape whenever prizes change (and we're not mid-spin)
  useEffect(() => {
    if (!transitioning && prizes.length > 0) {
      setTape(buildIdleTape(prizes))
      setTranslateY(0)
    }
  }, [prizes]) // eslint-disable-line react-hooks/exhaustive-deps

  // Trigger spin animation
  useEffect(() => {
    if (spinTrigger === prevTrigger.current) return
    prevTrigger.current = spinTrigger

    if (!winner || prizes.length === 0) return

    const { tape: newTape, winnerIdx } = buildSpinTape(prizes, winner)
    const targetY = -(winnerIdx - CENTER) * ITEM_H

    // 1. Set new tape, reset to top without transition
    setTape(newTape)
    setTranslateY(0)
    setTransitioning(false)

    // 2. Wait two frames for DOM to paint the reset, then start animation
    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        setTransitioning(true)
        setTranslateY(targetY)
      })
    })
  }, [spinTrigger]) // eslint-disable-line react-hooks/exhaustive-deps

  function handleTransitionEnd() {
    setTransitioning(false)
    onSpinEnd()
  }

  if (prizes.length === 0) return null

  return (
    <div className="slot-card">
      <p className="slot-label">— PRIZE ROULETTE —</p>

      <div className="slot-machine">
        {/* Center highlight line */}
        <div className="slot-highlight" />

        {/* Top / bottom fade overlays */}
        <div className="slot-fade-top" />
        <div className="slot-fade-bottom" />

        {/* Visible window */}
        <div className="slot-window">
          <div
            className="slot-drum"
            style={{
              transform: `translateY(${translateY}px)`,
              transition: transitioning
                ? `transform 3.2s cubic-bezier(0.05, 0.9, 0.1, 1.0)`
                : 'none',
            }}
            onTransitionEnd={transitioning ? handleTransitionEnd : undefined}
          >
            {tape.map((item, i) => (
              <div
                key={item._key || i}
                className={`slot-drum-item${i === CENTER && !transitioning ? ' is-center' : ''}`}
              >
                {item.name}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
