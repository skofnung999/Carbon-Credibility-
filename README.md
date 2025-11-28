# 🌍 Carbon Fraud Codex

An AI-powered carbon credit fraud detection system that analyzes satellite data, emissions history, and energy usage patterns to identify anomalies and flag potential fraud in carbon credit claims.

![Carbon Fraud Detection](https://img.shields.io/badge/AI-Fraud%20Detection-ff00ff)
![React](https://img.shields.io/badge/React-18.2-00ff88)
![TypeScript](https://img.shields.io/badge/TypeScript-5.3-blue)
![n8n](https://img.shields.io/badge/n8n-Workflow-orange)
![Groq](https://img.shields.io/badge/Groq-Llama%203.3-purple)

## 🎯 Features

- **AI-Powered Analysis**: Uses Groq's Llama 3.3 70B model for intelligent fraud detection
- **Multi-Factor Risk Assessment**: Analyzes anomaly scores, carbon efficiency, CO2 emissions, and satellite pollution data
- **Three-Tier Risk Classification**: 
  - 🔴 High Risk (anomaly score > 0.75)
  - 🟡 Medium Risk (anomaly score 0.50-0.75)
  - 🟢 Low Risk (anomaly score < 0.50)
- **Real-Time Processing**: Instant analysis with visual feedback
- **Demo Mode**: Works without n8n setup for quick testing
- **Professional UI**: Cyberpunk-inspired neon interface with rotating globe visualization

## 🚀 Quick Start

### Prerequisites

- Node.js 16+ and npm
- (Optional) n8n for full AI-powered analysis
- (Optional) Groq API key for AI features

### Installation

1. **Clone the repository**
```bash
git clone https://github.com/yourusername/carbon-fraud-codex.git
cd carbon-fraud-codex
```

2. **Install dependencies**
```bash
npm install
```

3. **Start the frontend**
```bash
npm run dev
```

4. **Open your browser**
```
http://localhost:3000
```

## 📊 Usage

### Demo Mode (No Setup Required)

1. Start the frontend: `npm run dev`
2. Upload `ultimate-carbon-data.csv` or paste CSV data
3. Click "RUN ANALYSIS"
4. View fraud alerts categorized by risk level

### Full Mode (With n8n + Groq AI)

1. **Start n8n**
```bash
npx n8n
```

2. **Import workflow**
   - Open http://localhost:5678
   - Import `.vscode/new.json`
   - Add your Groq API key in the "Groq Analysis" node
   - Activate the workflow

3. **Run analysis**
   - Frontend will automatically use n8n when available
   - Get AI-powered fraud detection results

## 📁 Project Structure

```
carbon-fraud-codex/
├── src/
│   ├── components/
│   │   ├── Dashboard.tsx          # Statistics overview
│   │   ├── UploadSection.tsx      # CSV upload & analysis
│   │   └── ResultsPanel.tsx       # Fraud alerts display
│   ├── types.ts                   # TypeScript interfaces
│   ├── App.tsx                    # Main application
│   └── main.tsx                   # Entry point
├── .vscode/
│   └── new.json                   # n8n workflow configuration
├── ultimate-carbon-data.csv       # Sample dataset (70 regions)
├── package.json
└── README.md
```

## 🔬 How It Works

### Data Analysis

The system analyzes carbon credit data using multiple metrics:

1. **Anomaly Score** (0-1): Primary fraud indicator
2. **Carbon Efficiency**: Energy output vs CO2 emissions ratio
3. **CO2 Emissions**: Total estimated tons
4. **Satellite Data**: PM2.5 and NO2 pollution indices
5. **Green Cover Index**: Vegetation coverage percentage

### Risk Classification

```typescript
High Risk:    anomaly_score > 0.75 OR (carbon_efficiency < 2.0 AND co2 > 25000)
Medium Risk:  anomaly_score > 0.50 OR (carbon_efficiency < 3.0 AND co2 > 15000)
Low Risk:     All other cases
```

### Workflow (n8n)

1. **Webhook Trigger**: Receives CSV data from frontend
2. **Parse CSV**: Converts tab-delimited data to JSON
3. **Batch Processing**: Groups rows for efficient API calls
4. **Groq Analysis**: AI analyzes each batch for fraud patterns
5. **Parse Response**: Extracts structured fraud alerts
6. **Filter & Format**: Categorizes by risk level
7. **Return Results**: Sends alerts back to frontend

## 📈 Sample Data

The included `ultimate-carbon-data.csv` contains:

- **70 regions** across 6 continents
- **Years**: 2021-2023
- **Risk Distribution**:
  - 20 High-risk regions (anomaly score > 0.75)
  - 25 Medium-risk regions (anomaly score 0.50-0.75)
  - 25 Low-risk regions (anomaly score < 0.50)

### CSV Format

Tab-delimited file with columns:
```
region_id  year  latitude  longitude  industrial_energy_MWh  
residential_energy_MWh  co2_estimated_tons  satellite_pm25_index  
satellite_no2_index  carbon_efficiency  green_cover_index  anomaly_score
```

## 🛠️ Technology Stack

### Frontend
- **React 18** - UI framework
- **TypeScript** - Type safety
- **Vite** - Build tool
- **Axios** - HTTP client
- **CSS3** - Custom animations & styling

### Backend/Workflow
- **n8n** - Workflow automation
- **Groq API** - AI inference (Llama 3.3 70B)
- **Node.js** - Runtime environment

## 🎨 UI Features

- **Rotating Globe**: 3D wireframe visualization
- **Neon Aesthetics**: Pink, magenta, and green color scheme
- **Real-time Animations**: Pulsing effects, scanlines, glitch text
- **Responsive Design**: Works on desktop and mobile
- **Dark Theme**: Easy on the eyes for extended use

## 🔧 Configuration

### Environment Variables

Create a `.env` file (optional):
```env
VITE_N8N_URL=http://localhost:5678
VITE_GROQ_API_KEY=your_groq_api_key_here
```

### n8n Workflow

The workflow is pre-configured in `.vscode/new.json`. Key nodes:

- **Webhook**: Receives POST requests at `/webhook/carbon-fraud-analysis`
- **Groq Analysis**: Calls Groq API with Llama 3.3 70B
- **Response**: Returns JSON array of fraud alerts

## 📝 API Reference

### POST /webhook/carbon-fraud-analysis

**Request Body:**
```json
{
  "data": "region_id\tyear\tlatitude\t...\n1\t2023\t34.05\t..."
}
```

**Response:**
```json
[
  {
    "alert_type": "CARBON_CREDIT_FRAUD_DETECTED",
    "region_id": "1",
    "year": "2023",
    "risk_level": "high",
    "risk_score": 0.92,
    "fraud_indicators": ["Critical anomaly score: 0.92", "..."],
    "suspicious_metrics": ["anomaly_score: 0.92", "..."],
    "verification_steps": ["Immediate satellite imagery verification", "..."],
    "summary": "Region 1 (2023) shows critical anomalies...",
    "alert_message": "Immediate verification required",
    "timestamp": "2024-01-15T10:30:00.000Z"
  }
]
```

## 🤝 Contributing

Contributions are welcome! Please follow these steps:

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- **Groq** for providing fast AI inference
- **n8n** for workflow automation platform
- **Carbon credit verification community** for domain expertise

## 📧 Contact

For questions or support, please open an issue on GitHub.

---

**Built with 💚 for a sustainable future**
