// ERGON - Express App Setup

const express = require('express');
const cors = require('cors');
const path = require('path');
const config = require('./config');
const routes = require('./routes');

const app = express();

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Phục vụ file tĩnh (frontend)
const frontendPath = path.join(__dirname, '..', '..', 'frontend', 'web');
app.use(express.static(frontendPath));

// API routes
app.use('/api', routes);

// Health check
app.get('/api/health', (_req, res) => {
  res.json({ ok: true, service: 'ergon-api', timestamp: new Date().toISOString() });
});

// Mọi route khác đều trả về index.html (cho SPA sau này)
app.get('*', (_req, res) => {
  res.sendFile(path.join(frontendPath, 'index.html'));
});

// 404 handler cho API
app.use('/api/*', (_req, res) => {
  res.status(404).json({ error: 'API endpoint not found' });
});

// Error handler
app.use((err, _req, res, _next) => {
  console.error('[ERROR]', err);
  res.status(500).json({ error: 'Internal server error' });
});

module.exports = app;
