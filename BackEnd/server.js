const path = require('path');
const express = require('express');
const cors = require('cors');
require('dotenv').config();

const app = express();
app.use(cors());
app.use(express.json());

// Serve frontend build if present (adjust path if different)
const buildPath = path.join(__dirname, '..', 'FrontEnd', 'build');
app.use(express.static(buildPath));

// Basic endpoints
app.get('/status', (req, res) => {
  res.json({ status: 'ok', time: new Date().toISOString() });
});

app.get('/', (req, res) => {
  // if frontend build exists, serve it; otherwise return JSON
  if (require('fs').existsSync(path.join(buildPath, 'index.html'))) {
    res.sendFile(path.join(buildPath, 'index.html'));
  } else {
    res.send('API running — use /status or POST /review');
  }
});

// Example review endpoint (replace with real logic)
app.post('/review', async (req, res) => {
  try {
    const { text } = req.body;
    if (!text) return res.status(400).json({ error: 'Missing "text" in body' });

    // Placeholder processing — replace with real review logic / ML call
    const score = Math.max(0, Math.min(100, Math.round((text.length % 100))));
    const result = {
      inputLength: text.length,
      score,
      verdict: score > 50 ? 'pass' : 'needs_review',
      summary: text.slice(0, 200)
    };

    res.json(result);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// 404 fallback
app.use((req, res) => res.status(404).json({ error: 'Not found' }));

const port = process.env.PORT || 3000;
app.listen(port, () => console.log(`Server listening on http://localhost:${port}`));