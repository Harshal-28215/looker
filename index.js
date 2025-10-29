const express = require('express');
const cors = require('cors');
const app = express();
const port = 3000;

app.use(cors());

const sampleData = [
    { date: '2025-10-01', impressions: 1500, clicks: 120 },
    { date: '2025-10-02', impressions: 1650, clicks: 135 },
    { date: '2025-10-03', impressions: 1400, clicks: 110 },
    { date: '2025-10-04', impressions: 1800, clicks: 155 },
    { date: '2025-10-05', impressions: 1750, clicks: 148 },
];

app.get('/data', (req, res) => {
    console.log('Request received for /data endpoint');
    res.json(sampleData);
});

app.listen(port, () => {
    console.log(`Node.js API listening at http://localhost:${port}`);
});