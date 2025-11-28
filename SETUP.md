# Carbon Fraud Detection - Setup Guide

## Quick Start

### 1. Start n8n

```bash
npx n8n
```

n8n will start on `http://localhost:5678`

### 2. Import Workflow

1. Open n8n at http://localhost:5678
2. Click **"Add workflow"** → **"Import from file"**
3. Select `.vscode/new.json`
4. The workflow will be imported

### 3. Configure Groq API Key

1. In the workflow, find the **"Groq Analysis"** node
2. Click on it
3. Replace `YOUR_GROQ_API_KEY` with your actual Groq API key
   - Get one free at: https://console.groq.com/keys

### 4. Activate Workflow

1. Click the **toggle switch** at the top right to activate the workflow
2. The webhook will now be available at:
   ```
   http://localhost:5678/webhook/carbon-fraud-analysis
   ```

### 5. Start Frontend

```bash
npm install
npm run dev
```

Frontend will start on `http://localhost:3000`

## Testing

### Option 1: Use the Frontend
1. Open http://localhost:3000
2. Upload `sample-carbon-data.csv` or paste the CSV content
3. Click **"RUN ANALYSIS"**
4. View fraud alerts

### Option 2: Test with cURL

```bash
curl -X POST http://localhost:5678/webhook/carbon-fraud-analysis \
  -H "Content-Type: application/json" \
  -d '{"data": "region_id\tyear\tlatitude\tlongitude\tindustrial_energy_MWh\tresidential_energy_MWh\tco2_estimated_tons\tsatellite_pm25_index\tsatellite_no2_index\tcarbon_efficiency\tgreen_cover_index\tanomaly_score\n1\t2021\t-14.72\t-162.44\t1999.67\t2753.35\t1313.32\t80.93\t111.35\t3.61\t0.42\t0.44"}'
```

### Option 3: Manual Test in n8n
1. Click **"Start Audit (Manual)"** node
2. Click **"Execute Node"**
3. View results in the workflow

## Troubleshooting

### Error: 500 Internal Server Error
- Make sure n8n is running
- Check that the workflow is **activated** (toggle switch on)
- Verify Groq API key is set correctly

### Error: Network Error / CORS
- Ensure n8n is running on port 5678
- Check browser console for detailed errors
- Try disabling browser extensions

### No Results Returned
- Check n8n execution log for errors
- Verify CSV data is tab-delimited
- Ensure Groq API key has credits

### Frontend Won't Start
```bash
# Clear node_modules and reinstall
rm -rf node_modules package-lock.json
npm install
npm run dev
```

## Architecture

```
Frontend (React)
    ↓ POST /webhook/carbon-fraud-analysis
n8n Workflow
    ↓ Parse CSV → Batch → Groq Analysis
Groq API (Llama 3.3 70B)
    ↓ Returns fraud analysis
n8n Workflow
    ↓ Filter high-risk → Format alerts
Frontend (Display Results)
```

## CSV Format

The CSV must be **tab-delimited** with these columns:
- region_id
- year
- latitude
- longitude
- industrial_energy_MWh
- residential_energy_MWh
- co2_estimated_tons
- satellite_pm25_index
- satellite_no2_index
- carbon_efficiency
- green_cover_index
- anomaly_score

See `sample-carbon-data.csv` for example.
