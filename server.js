const express = require('express');
const path = require('path');
const cors = require('cors');
const { fetch } = require('undici');
require('dotenv').config();

const app = express();
const port = process.env.PORT ? Number(process.env.PORT) : 3000;

// Middlewares
app.use(cors());
app.use(express.json());

// Utilities and providers
const { getStateInfo, listStates } = require(path.join(__dirname, 'utils', 'stateZips'));
const { searchWalmart } = require(path.join(__dirname, 'providers', 'walmart'));

// API routes
app.get('/api/health', (_req, res) => {
  res.json({ status: 'ok', time: new Date().toISOString() });
});

app.get('/api/states', (_req, res) => {
  res.json(listStates());
});

// Search products by state and query; aggregates across representative ZIP codes
app.get('/api/search', async (req, res) => {
  try {
    const stateParam = (req.query.state || '').toString();
    const query = (req.query.q || req.query.query || '').toString().trim();

    if (!stateParam) {
      return res.status(400).json({ error: 'Missing "state" query parameter' });
    }
    if (!query) {
      return res.status(400).json({ error: 'Missing "q" query parameter' });
    }

    const stateInfo = getStateInfo(stateParam);
    if (!stateInfo) {
      return res.status(404).json({ error: `Unknown state: ${stateParam}` });
    }

    const zipCodes = stateInfo.zips;
    const tasks = zipCodes.map(async (zip) => {
      const results = await searchWalmart(query, zip);
      return {
        stateCode: stateInfo.code,
        stateName: stateInfo.name,
        zip,
        locationLabel: `${zip} · ${stateInfo.code}`,
        items: results,
      };
    });

    const grouped = await Promise.all(tasks);
    res.json({
      state: { code: stateInfo.code, name: stateInfo.name },
      query,
      groups: grouped,
    });
  } catch (err) {
    // eslint-disable-next-line no-console
    console.error('Search error', err);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// Static client (Vite build) if available
const clientDist = path.join(__dirname, 'client', 'dist');
app.use(express.static(clientDist));
app.get('/', (_req, res) => {
  const indexPath = path.join(clientDist, 'index.html');
  if (require('fs').existsSync(indexPath)) {
    return res.sendFile(indexPath);
  }
  return res.sendFile(path.join(__dirname, 'index.html'));
});

app.listen(port, () => {
  console.log(`🚀 Server is running at http://localhost:${port}`);
});