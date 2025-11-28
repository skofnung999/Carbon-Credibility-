import { FraudAlert } from '../types'
import './Dashboard.css'

interface DashboardProps {
  alerts: FraudAlert[]
}

function Dashboard({ alerts }: DashboardProps) {
  const stats = {
    total: alerts.length,
    high: alerts.filter(a => a.risk_level === 'high').length,
    medium: alerts.filter(a => a.risk_level === 'medium').length,
    low: alerts.filter(a => a.risk_level === 'low').length,
  }

  return (
    <div className="dashboard">
      <h2 className="dashboard-title">THREAT ASSESSMENT</h2>
      <div className="stats-grid">
        <div className="stat-card">
          <div className="stat-value">{stats.total}</div>
          <div className="stat-label">TOTAL ANALYZED</div>
        </div>
        <div className="stat-card stat-high">
          <div className="stat-value">{stats.high}</div>
          <div className="stat-label">HIGH RISK</div>
        </div>
        <div className="stat-card stat-medium">
          <div className="stat-value">{stats.medium}</div>
          <div className="stat-label">MEDIUM RISK</div>
        </div>
        <div className="stat-card stat-low">
          <div className="stat-value">{stats.low}</div>
          <div className="stat-label">LOW RISK</div>
        </div>
      </div>
    </div>
  )
}

export default Dashboard
