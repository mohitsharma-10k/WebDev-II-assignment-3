import './StatsPanel.css'

function StatCard({ label, value, variant }) {
  return (
    <div className={`stat-card stat-card--${variant || 'default'}`}>
      <span className="stat-label">{label}</span>
      <span className="stat-value">{value}</span>
    </div>
  )
}

function StatsPanel({ total, passing, failing, avg }) {
  return (
    <div className="stats-panel">
      <StatCard label="TOTAL"     value={total}   variant="default" />
      <StatCard label="PASSED"    value={passing} variant="pass"    />
      <StatCard label="FAILED"    value={failing} variant="fail"    />
      <StatCard label="AVG SCORE" value={avg}     variant="avg"     />
    </div>
  )
}

export default StatsPanel
