const express = require('express');
const cors = require('cors');

const investigationStore = require('./utils/store');
const { performInvestigation } = require('./services/scraper');
const { generatePdfReport } = require('./services/pdfGenerator');

const app = express();
app.use(cors());
app.use(express.json());

// API Endpoint: Initiate target snapshot and analysis
app.post('/api/investigate', async (req, res) => {
    const { url } = req.body;
    if (!url) return res.status(400).json({ error: "Target URL required" });

    try {
        const responseData = await performInvestigation(url);
        res.json(responseData);
    } catch (err) {
        res.status(500).json({ error: "Failed to investigate target", details: err.message });
    }
});

// API Endpoint: Download ISO/IEC 27037 compliant PDF evidence package
app.get('/api/download-report', (req, res) => {
    const hash = req.query.hash;
    const session = investigationStore.get(hash);

    if (!session) {
        return res.status(404).send('Session expired or server restarted. Please perform a new extraction.');
    }

    generatePdfReport(session, res);
});

process.on('uncaughtException', (err) => {
    console.log(`[HANDLED ERROR] Prevented crash: ${err.message}`);
});

const PORT = 5001;
app.listen(PORT, () => {
    console.log(`SIH Forensic Backend running on http://localhost:5001`);
});