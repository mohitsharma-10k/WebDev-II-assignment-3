import { useState } from 'react'
import './AddStudentForm.css'

function AddStudentForm({ onAdd }) {
  const [name, setName]   = useState('')
  const [score, setScore] = useState('')
  const [error, setError] = useState('')

  const handleAdd = () => {
    const trimmed = name.trim()
    const parsed  = parseInt(score, 10)

    if (!trimmed) {
      setError('Enter a student name.')
      return
    }
    if (isNaN(parsed) || parsed < 0 || parsed > 100) {
      setError('Score must be 0 – 100.')
      return
    }

    onAdd(trimmed, parsed)
    setName('')
    setScore('')
    setError('')
  }

  const handleKey = (e) => {
    if (e.key === 'Enter') handleAdd()
  }

  return (
    <div className="form-card">
      <div className="form-header">
        <span className="form-label">
          <span className="dot-sm" /> REGISTER STUDENT
        </span>
        <span className="form-tag">NEW ENTRY</span>
      </div>

      <div className="form-row">
        <input
          className="form-input"
          type="text"
          placeholder="Student name"
          value={name}
          onChange={e => { setName(e.target.value); setError('') }}
          onKeyDown={handleKey}
          maxLength={50}
        />
        <input
          className="form-input score-input"
          type="number"
          placeholder="Score (0–100)"
          value={score}
          min={0}
          max={100}
          onChange={e => { setScore(e.target.value); setError('') }}
          onKeyDown={handleKey}
        />
        <button className="add-btn" onClick={handleAdd}>
          + ADD
        </button>
      </div>

      {error && <p className="form-error">{error}</p>}
    </div>
  )
}

export default AddStudentForm
