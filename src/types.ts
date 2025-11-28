export interface FraudAlert {
  alert_type: string
  region_id: string
  year: string
  risk_level: 'low' | 'medium' | 'high'
  risk_score: number
  fraud_indicators: string[]
  suspicious_metrics: string[]
  verification_steps: string[]
  summary: string
  alert_message: string
  timestamp: string
}

export interface AnalysisStats {
  total: number
  high_risk: number
  medium_risk: number
  low_risk: number
}
