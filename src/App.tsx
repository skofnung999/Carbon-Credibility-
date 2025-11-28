import { useState } from 'react'
import Dashboard from './components/Dashboard'
import UploadSection from './components/UploadSection'
import ResultsPanel from './components/ResultsPanel'
import { FraudAlert } from './types'
import './App.css'

function App() {
  const [alerts, setAlerts] = useState<FraudAlert[]>([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const handleAnalysisComplete = (results: FraudAlert[]) => {
    setAlerts(results)
    setLoading(false)
  }

  const handleAnalysisStart = () => {
    setLoading(true)
    setError(null)
    setAlerts([])
  }

  const handleError = (err: string) => {
    setError(err)
    setLoading(false)
  }

  return (
    <div className="app">
      <header className="app-header">
        <div className="header-content">
          <h1 className="app-title">Carbon Fraud Detection System</h1>
          <p className="app-subtitle">
            AI-powered analysis of carbon credit claims using satellite data and emissions patterns
          </p>
        </div>
      </header>

      <main className="app-main">
        <Dashboard alerts={alerts} />
        
        <UploadSection 
          onAnalysisStart={handleAnalysisStart}
          onAnalysisComplete={handleAnalysisComplete}
          onError={handleError}
          loading={loading}
        />

        {error && (
          <div className="error-banner">
            <span className="error-banner-icon">⚠</span>
            <span>{error}</span>
          </div>
        )}

        {loading && (
          <div className="loading-container">
            <div className="loading-spinner"></div>
            <p className="loading-text">Analyzing carbon credit data</p>
            <p className="loading-subtext">This may take a few moments...</p>
          </div>
        )}

        {alerts.length > 0 && <ResultsPanel alerts={alerts} />}
      </main>

      <footer className="app-footer">
        <div className="footer-content">
          <div className="footer-status">
            <span className="status-indicator"></span>
            <span>System Active</span>
          </div>
          <div className="footer-powered">
            Powered by <strong>Groq AI</strong> • Llama 3.3 70B
          </div>
        </div>
      </footer>
    </div>
  )
}

export default App
