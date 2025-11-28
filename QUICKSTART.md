# Quick Start Guide

## Option 1: Demo Mode (No n8n Required)

The frontend now has a **built-in demo mode** that works without n8n!

1. **Start the frontend:**
   ```bash
   npm install
   npm run dev
   ```
   Or double-click `start-frontend.bat` (Windows)

2. **Open browser:**
   - Go to http://localhost:3000

3. **Upload CSV:**
   - Click "UPLOAD CSV FILE" and select `sample-carbon-data.csv`
   - OR paste CSV data directly into the text area

4. **Run Analysis:**
   - Click "⚡ RUN ANALYSIS"
   - The app will automatically use demo mode if n8n isn't running
   - View fraud alerts!

## Option 2: Full Mode (With n8n + Groq AI)

For real AI-powered analysis:

### Step 1: Start n8n

```bash
npx n8n
```
Or double-click `start-n8n.bat` (Windows)

Wait for: `Editor is now accessible via: http://localhost:5678/`

### Step 2: Import Workflow

1. Open http://localhost:5678
2. Click **"Add workflow"** → **"Import from file"**
3. Select `.vscode/new.json`

### Step 3: Configure Groq API

1. Get a free API key: https://console.groq.com/keys
2. In the workflow, click the **"Groq Analysis"** node
3. Replace `YOUR_GROQ_API_KEY` with your actual key
4. Click **Save**

### Step 4: Activate Workflow

1. Toggle the switch at the top right to **ON**
2. You should see "Workflow activated"

### Step 5: Start Frontend

```bash
npm run dev
```
Or double-click `start-frontend.bat` (Windows)

### Step 6: Test

1. Open http://localhost:3000
2. Upload `sample-carbon-data.csv`
3. Click "⚡ RUN ANALYSIS"
4. Now it uses real AI analysis!

## Troubleshooting

### "Connection Refused" Error
- **Solution:** n8n isn't running. Either:
  - Start n8n (see Step 1 above)
  - OR just use demo mode (it works automatically!)

### "Analysis Failed" Error
- Check n8n is running on port 5678
- Make sure workflow is **activated** (toggle ON)
- Verify Groq API key is correct

### No High-Risk Alerts
- The sample data has several high-risk regions
- Check regions with `anomaly_score > 0.6`
- Try uploading the full `sample-carbon-data.csv`

## What's the Difference?

| Feature | Demo Mode | Full Mode (n8n + Groq) |
|---------|-----------|------------------------|
| Setup | None needed | Requires n8n + API key |
| Analysis | Rule-based | AI-powered (Llama 3.3) |
| Speed | Instant | 2-5 seconds |
| Accuracy | Basic | Advanced |
| Cost | Free | Free (Groq tier) |

## Sample Data

The `sample-carbon-data.csv` includes:
- 50 carbon credit regions
- Years 2015-2023
- Multiple high-risk fraud cases
- Satellite pollution data
- Energy consumption metrics

High-risk regions to look for:
- Region 3, 4, 5, 6 (anomaly_score > 0.6)
- Region 32, 50 (anomaly_score > 0.8)

Enjoy detecting carbon fraud! 🌍⚡
