import { useState } from 'react'
import Header from './components/Header.jsx'
import StatsPanel from './components/StatsPanel.jsx'
import AddStudentForm from './components/AddStudentForm.jsx'
import StudentTable from './components/StudentTable.jsx'
import './App.css'

const INITIAL_STUDENTS = [
  { id: 1, name: 'Aman Sharma', score: 78 },
  { id: 2, name: 'Riya Mehta', score: 45 },
  { id: 3, name: 'Karan Singh', score: 90 },
  { id: 4, name: 'Neha Gupta', score: 32 },
]

let nextId = INITIAL_STUDENTS.length + 1

function App() {
  const [students, setStudents] = useState(INITIAL_STUDENTS)

  const addStudent = (name, score) => {
    setStudents(prev => [...prev, { id: nextId++, name, score }])
  }

  const updateScore = (id, newScore) => {
    setStudents(prev =>
      prev.map(s => (s.id === id ? { ...s, score: newScore } : s))
    )
  }

  const deleteStudent = (id) => {
    setStudents(prev => prev.filter(s => s.id !== id))
  }

  const total   = students.length
  const passing = students.filter(s => s.score >= 40).length
  const failing = total - passing
  const avg     = total
    ? Math.round(students.reduce((acc, s) => acc + s.score, 0) / total)
    : 0

  return (
    <div className="app">
      <Header />
      <AddStudentForm onAdd={addStudent} />
      <StatsPanel total={total} passing={passing} failing={failing} avg={avg} />
      <StudentTable
        students={students}
        onUpdateScore={updateScore}
        onDelete={deleteStudent}
      />
      <footer className="footer">
        <span>ACADEMIC TERMINAL</span>
        <span>·</span>
        <span>SCORE ENGINE</span>
      </footer>
    </div>
  )
}

export default App
