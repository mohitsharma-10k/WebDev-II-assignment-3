import { useState } from 'react'
import './StudentRow.css'

function StudentRow({ student, index, onUpdateScore, onDelete }) {
  const [editScore, setEditScore] = useState(String(student.score))
  const [saved, setSaved]         = useState(false)

  const isPassing = student.score >= 40

  const handleSave = () => {
    const parsed = parseInt(editScore, 10)
    if (isNaN(parsed) || parsed < 0 || parsed > 100) return
    onUpdateScore(student.id, parsed)
    setSaved(true)
    setTimeout(() => setSaved(false), 1200)
  }

  const handleKey = (e) => {
    if (e.key === 'Enter') handleSave()
  }

  return (
    <tr className="student-row" style={{ animationDelay: `${index * 0.05}s` }}>
      <td className="col-name">{student.name}</td>

      <td className="col-score">
        <span className={`score-num ${isPassing ? 'score-pass' : 'score-fail'}`}>
          {student.score}
        </span>
      </td>

      <td className="col-status">
        <span className={`status-badge ${isPassing ? 'badge-pass' : 'badge-fail'}`}>
          <span className="badge-dot" />
          {isPassing ? 'PASS' : 'FAIL'}
        </span>
      </td>

      <td className="col-update">
        <div className="update-group">
          <input
            className="update-input"
            type="number"
            min={0}
            max={100}
            value={editScore}
            onChange={e => setEditScore(e.target.value)}
            onKeyDown={handleKey}
          />
          <button
            className={`save-btn ${saved ? 'save-btn--saved' : ''}`}
            onClick={handleSave}
          >
            {saved ? 'SAVED' : 'SAVE'}
          </button>
          <button className="del-btn" onClick={() => onDelete(student.id)} title="Remove">
            ✕
          </button>
        </div>
      </td>
    </tr>
  )
}

export default StudentRow
