import StudentRow from './StudentRow.jsx'
import './StudentTable.css'

function StudentTable({ students, onUpdateScore, onDelete }) {
  return (
    <div className="table-card">
      <div className="table-header">
        <span className="table-label">STUDENT RECORDS</span>
        <span className="table-count">{students.length} {students.length === 1 ? 'entry' : 'entries'}</span>
      </div>

      <div className="table-scroll">
        <table className="student-table">
          <thead>
            <tr>
              <th>NAME</th>
              <th>SCORE</th>
              <th>STATUS</th>
              <th>UPDATE</th>
            </tr>
          </thead>
          <tbody>
            {students.length === 0 ? (
              <tr>
                <td colSpan={4} className="empty-row">
                  NO RECORDS FOUND — ADD A STUDENT ABOVE
                </td>
              </tr>
            ) : (
              students.map((student, i) => (
                <StudentRow
                  key={student.id}
                  student={student}
                  index={i}
                  onUpdateScore={onUpdateScore}
                  onDelete={onDelete}
                />
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  )
}

export default StudentTable
