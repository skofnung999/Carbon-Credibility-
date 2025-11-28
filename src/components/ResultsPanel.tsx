import { FraudAlert } from '../types'
import './ResultsPanel.css'

interface ResultsPanelProps {
  alerts: FraudAlert[]
}

function ResultsPanel({ alerts }: ResultsPanelProps) {
  const getRiskClass = (level: string) => {
    switch (level) {
      case 'high': return 'risk-high'
      case 'medium': return 'risk-medium'
      case 'low': return 'risk-low'
      default: return ''
    }
  }

  return (
    <div className="results-panel">
      <h2 className="results-title">⚠ FRAUD ALERTS</h2>
      
      <div className="alerts-container">
        {alerts.map((alert, index) => (
          <div key={index} className={`alert-card ${getRiskClass(alert.risk_level)}`}>
            <div className="alert-header">
              <div className="alert-badge">
                {alert.risk_level.toUpperCase()}
              </div>
              <div className="alert-meta">
                <span>Region: {alert.region_id}</span>
                <span>Year: {alert.year}</span>
              </div>
            </div>

            <div className="alert-body">
              <div className="alert-section">
                <h3>SUMMARY</h3>
                <p>{alert.summary}</p>
              </div>

              <div className="alert-section">
                <h3>RISK SCORE</h3>
                <div className="risk-bar">
                  <div 
                    className="risk-fill" 
                    style={{ width: `${alert.risk_score * 100}%` }}
                  ></div>
                  <span className="risk-value">{(alert.risk_score * 100).toFixed(0)}%</span>
                </div>
              </div>

              {alert.fraud_indicators.length > 0 && (
                <div className="alert-section">
                  <h3>FRAUD INDICATORS</h3>
                  <ul className="indicator-list">
                    {alert.fraud_indicators.map((indicator, i) => (
                      <li key={i}>⚠ {indicator}</li>
                    ))}
                  </ul>
                </div>
              )}

              {alert.suspicious_metrics.length > 0 && (
                <div className="alert-section">
                  <h3>SUSPICIOUS METRICS</h3>
                  <ul className="metric-list">
                    {alert.suspicious_metrics.map((metric, i) => (
                      <li key={i}>📊 {metric}</li>
                    ))}
                  </ul>
                </div>
              )}

              {alert.verification_steps.length > 0 && (
                <div className="alert-section">
                  <h3>VERIFICATION STEPS</h3>
                  <ol className="verification-list">
                    {alert.verification_steps.map((step, i) => (
                      <li key={i}>{step}</li>
                    ))}
                  </ol>
                </div>
              )}

              <div className="alert-footer">
                <span className="alert-message">{alert.alert_message}</span>
                <span className="alert-timestamp">
                  {new Date(alert.timestamp).toLocaleString()}
                </span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

export default ResultsPanel
