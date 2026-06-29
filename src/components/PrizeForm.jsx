import { useState } from 'react'

export default function PrizeForm({ onAdd }) {
  const [name, setName]     = useState('')
  const [weight, setWeight] = useState('')
  const [errors, setErrors] = useState({})

  function validate() {
    const e = {}
    if (!name.trim()) e.name = '상품명을 입력해 주세요.'
    if (!weight || isNaN(Number(weight)) || Number(weight) <= 0)
      e.weight = '1 이상의 숫자를 입력해 주세요.'
    return e
  }

  function handleSubmit(e) {
    e.preventDefault()
    const errs = validate()
    if (Object.keys(errs).length) { setErrors(errs); return }

    onAdd({ name: name.trim(), weight: Number(weight) })
    setName('')
    setWeight('')
    setErrors({})
  }

  return (
    <form className="prize-form" onSubmit={handleSubmit} noValidate>
      <div className={`form-group name-group`}>
        <label className="form-label" htmlFor="prize-name">상품명</label>
        <input
          id="prize-name"
          className={`form-input${errors.name ? ' error' : ''}`}
          type="text"
          placeholder="예) 스타벅스 기프티콘"
          value={name}
          onChange={e => { setName(e.target.value); setErrors(v => ({ ...v, name: '' })) }}
        />
        {errors.name && <p className="form-hint" style={{ color: 'var(--danger)' }}>{errors.name}</p>}
      </div>

      <div className={`form-group weight-group`}>
        <label className="form-label" htmlFor="prize-weight">가중치</label>
        <input
          id="prize-weight"
          className={`form-input${errors.weight ? ' error' : ''}`}
          type="number"
          min="1"
          step="1"
          placeholder="예) 10"
          value={weight}
          onChange={e => { setWeight(e.target.value); setErrors(v => ({ ...v, weight: '' })) }}
        />
        {errors.weight && <p className="form-hint" style={{ color: 'var(--danger)' }}>{errors.weight}</p>}
      </div>

      <button type="submit" className="add-btn">+ 추가</button>
    </form>
  )
}
