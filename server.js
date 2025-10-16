const express = require('express');
const path = require('path');
const fs = require('fs');
const { searchWalmart } = require('./providers/walmartProvider');

const app = express();
const port = process.env.PORT || 3000;

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Serve static assets from root and assets folder
app.use(express.static(__dirname));
app.use('/assets', express.static(path.join(__dirname, 'assets')));

// States data endpoint
app.get('/api/states', (req, res) => {
  try {
    const statesPath = path.join(__dirname, 'data', 'states.json');
    const data = fs.readFileSync(statesPath, 'utf8');
    res.json(JSON.parse(data));
  } catch (error) {
    console.error('Failed to load states:', error);
    res.status(500).json({ error: 'Failed to load states' });
  }
});

// Search endpoint
app.get('/api/search', async (req, res) => {
  const query = String(req.query.q || '').trim();
  const stateCode = String(req.query.state || '').trim().toUpperCase();
  const citiesParam = String(req.query.cities || '').trim();
  let cities = citiesParam ? citiesParam.split(',').map((c) => c.trim()).filter(Boolean) : [];

  if (!query || !stateCode) {
    return res.status(400).json({ error: 'Missing required parameters: q, state' });
  }

  try {
    // Default to top cities from data if none explicitly selected
    if (cities.length === 0) {
      try {
        const statesPath = path.join(__dirname, 'data', 'states.json');
        const parsed = JSON.parse(fs.readFileSync(statesPath, 'utf8'));
        const state = (parsed.states || []).find((s) => s.code === stateCode);
        if (state && Array.isArray(state.cities)) {
          cities = state.cities.slice(0, 3);
        }
      } catch (e) {
        // Non-fatal if states cannot be read here; proceed with empty cities
      }
    }

    const data = await searchWalmart({ query, stateCode, cities });
    res.json(data);
  } catch (error) {
    console.error('Search failed:', error);
    res.status(500).json({ error: 'Search failed' });
  }
});

// Serve index.html for the root route
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'index.html'));
});

app.listen(port, () => {
  console.log(`🚀 App running at http://localhost:${port}`);
});