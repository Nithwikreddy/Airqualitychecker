const express = require('express');
const fetch = require('node-fetch');
const config = require('../config/config');
const router = express.Router();

router.get('/', async (req, res) => {
  const { lat, lon } = req.query;
  if (!lat || !lon) return res.status(400).json({ message: 'lat and lon required' });

  try {
    // Node 18+: global fetch available. Otherwise install node-fetch and require it.
    const url = `https://api.openweathermap.org/data/2.5/air_pollution?lat=${encodeURIComponent(lat)}&lon=${encodeURIComponent(lon)}&appid=${config.OPENWEATHER_KEY}`;
    const resp = await fetch(url);
    if (!resp.ok) return res.status(resp.status).json({ message: 'Upstream error' });
    const data = await resp.json();
    return res.json(data);
  } catch (err) {
    console.error('Air proxy error:', err);
    return res.status(500).json({ message: 'Failed to fetch air data' });
  }
});

module.exports = router;