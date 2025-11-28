import { useState, useRef } from 'react'
import axios from 'axios'
import { FraudAlert } from '../types'
import './UploadSection.css'

interface UploadSectionProps {
  onAnalysisStart: () => void
  onAnalysisComplete: (results: FraudAlert[]) => void
  onError: (error: string) => void
  loading: boolean
}

function UploadSection({ onAnalysisStart, onAnalysisComplete, onError, loading }: UploadSectionProps) {
  const [csvData, setCsvData] = useState('')
  const fileInputRef = useRef<HTMLInputElement>(null)

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (!file) return

    const reader = new FileReader()
    reader.onload = (event) => {
      const text = event.target?.result as string
      setCsvData(text)
    }
    reader.readAsText(file)
  }

  const handleAnalyze = async () => {
    if (!csvData.trim()) {
      onError('Please upload or paste CSV data first')
      return
    }

    onAnalysisStart()

    try {
      // Try to call n8n webhook endpoint
      const response = await axios.post('http://localhost:5678/webhook/carbon-fraud-analysis', {
        data: csvData
      }, {
        headers: {
          'Content-Type': 'application/json'
        },
        timeout: 5000
      })

      // Handle response - n8n returns array of alerts
      let results: FraudAlert[] = []
      
      if (Array.isArray(response.data)) {
        results = response.data
      } else if (response.data && typeof response.data === 'object') {
        results = [response.data]
      }

      if (results.length === 0) {
        onError('No fraud alerts detected or analysis returned empty results')
        return
      }

      onAnalysisComplete(results)
    } catch (err: any) {
      console.error('Analysis error:', err)
      
      // If n8n is not running, use demo mode
      if (err.code === 'ERR_NETWORK' || err.code === 'ECONNREFUSED') {
        console.log('n8n not running, using demo mode...')
        runDemoAnalysis()
      } else {
        onError(
          err.response?.data?.message || 
          err.message || 
          'Analysis failed. Make sure n8n is running on http://localhost:5678 and the workflow is active.'
        )
      }
    }
  }

  const runDemoAnalysis = () => {
    // Parse CSV to analyze
    const lines = csvData.split('\n').filter(l => l.trim())
    if (lines.length < 2) {
      onError('Invalid CSV format')
      return
    }

    const headers = lines[0].split('\t')
    const results: FraudAlert[] = []

    // Analyze each row
    for (let i = 1; i < lines.length; i++) {
      const cols = lines[i].split('\t')
      const row: any = {}
      headers.forEach((h, idx) => {
        row[h] = cols[idx]?.trim() || ''
      })

      const anomalyScore = parseFloat(row.anomaly_score || '0')
      const carbonEfficiency = parseFloat(row.carbon_efficiency || '0')
      const co2 = parseFloat(row.co2_estimated_tons || '0')
      const pm25 = parseFloat(row.satellite_pm25_index || '0')
      const no2 = parseFloat(row.satellite_no2_index || '0')

      let riskLevel: 'low' | 'medium' | 'high' = 'low'
      let riskScore = anomalyScore

      // Determine risk level based on multiple factors
      if (anomalyScore > 0.75 || (carbonEfficiency < 2.0 && co2 > 25000)) {
        riskLevel = 'high'
        riskScore = anomalyScore
      } else if (anomalyScore > 0.50 || (carbonEfficiency < 3.0 && co2 > 15000) || pm25 > 150) {
        riskLevel = 'medium'
        riskScore = anomalyScore
      } else {
        riskLevel = 'low'
        riskScore = anomalyScore
      }

      // Build fraud indicators based on actual data
      const indicators: string[] = []
      if (anomalyScore > 0.75) indicators.push(`Critical anomaly score: ${anomalyScore.toFixed(2)}`)
      else if (anomalyScore > 0.50) indicators.push(`Elevated anomaly score: ${anomalyScore.toFixed(2)}`)
      
      if (carbonEfficiency < 2.0) indicators.push(`Very low carbon efficiency: ${carbonEfficiency.toFixed(2)}`)
      else if (carbonEfficiency < 3.0) indicators.push(`Below average carbon efficiency: ${carbonEfficiency.toFixed(2)}`)
      
      if (co2 > 25000) indicators.push(`Excessive CO2 emissions: ${co2.toFixed(0)} tons`)
      else if (co2 > 15000) indicators.push(`High CO2 emissions: ${co2.toFixed(0)} tons`)
      
      if (pm25 > 180) indicators.push(`Severe PM2.5 pollution: ${pm25.toFixed(1)}`)
      if (no2 > 250) indicators.push(`High NO2 levels: ${no2.toFixed(1)}`)

      if (indicators.length === 0) {
        indicators.push('No significant anomalies detected')
      }

      // Create alert for all risk levels
      results.push({
        alert_type: 'CARBON_CREDIT_FRAUD_DETECTED',
        region_id: row.region_id || 'unknown',
        year: row.year || 'unknown',
        risk_level: riskLevel,
        risk_score: riskScore,
        fraud_indicators: indicators,
        suspicious_metrics: [
          `anomaly_score: ${anomalyScore.toFixed(2)}`,
          `carbon_efficiency: ${carbonEfficiency.toFixed(2)}`,
          `co2_estimated_tons: ${co2.toFixed(0)}`,
          `pm25_index: ${pm25.toFixed(1)}`,
          `no2_index: ${no2.toFixed(1)}`
        ],
        verification_steps: riskLevel === 'high' ? [
          'Immediate satellite imagery verification required',
          'Cross-check emissions data with local authorities',
          'Conduct on-site audit of energy consumption',
          'Review carbon credit documentation',
          'Investigate historical data patterns'
        ] : riskLevel === 'medium' ? [
          'Schedule satellite imagery review',
          'Request additional emissions documentation',
          'Verify energy consumption records',
          'Conduct periodic monitoring'
        ] : [
          'Standard periodic review',
          'Monitor for future anomalies',
          'Maintain documentation'
        ],
        summary: riskLevel === 'high' 
          ? `Region ${row.region_id} (${row.year}) shows critical anomalies requiring immediate investigation`
          : riskLevel === 'medium'
          ? `Region ${row.region_id} (${row.year}) shows moderate anomalies requiring review`
          : `Region ${row.region_id} (${row.year}) shows normal carbon credit patterns`,
        alert_message: riskLevel === 'high'
          ? 'Immediate verification required - High fraud risk detected'
          : riskLevel === 'medium'
          ? 'Review recommended - Moderate risk detected'
          : 'No immediate action required - Low risk',
        timestamp: new Date().toISOString()
      })
    }

    setTimeout(() => {
      onAnalysisComplete(results)
    }, 2000)
  }

  return (
    <div className="upload-section">
      <h2 className="section-title">DATA INPUT</h2>
      
      <div className="upload-controls">
        <button 
          className="btn-upload"
          onClick={() => fileInputRef.current?.click()}
          disabled={loading}
        >
          📁 UPLOAD CSV FILE
        </button>
        <input
          ref={fileInputRef}
          type="file"
          accept=".csv"
          onChange={handleFileUpload}
          style={{ display: 'none' }}
        />
      </div>

      <div className="csv-input-container">
        <textarea
          className="csv-input"
          placeholder="Or paste your CSV data here (tab-delimited)..."
          value={csvData}
          onChange={(e) => setCsvData(e.target.value)}
          disabled={loading}
          rows={10}
        />
      </div>

      <button 
        className="btn-analyze"
        onClick={handleAnalyze}
        disabled={loading || !csvData.trim()}
      >
        {loading ? '⚡ ANALYZING...' : '⚡ RUN ANALYSIS'}
      </button>
    </div>
  )
}

export default UploadSection
