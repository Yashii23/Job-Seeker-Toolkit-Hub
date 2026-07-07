const express = require('express');
const cors    = require('cors');
const path    = require('path');

const interviewsRouter = require('./routes/interviews');
const notesRouter      = require('./routes/notes');
const checklistRouter  = require('./routes/checklist');

const app  = express();
const PORT = process.env.PORT || 3001;

// ── Middleware ─────────────────────────────────────────────────────────────────
app.use(cors({ origin: 'http://localhost:5173' })); // allow Vite dev server
app.use(express.json());

// ── API Routes ─────────────────────────────────────────────────────────────────
app.use('/api/interviews', interviewsRouter);
app.use('/api/notes',      notesRouter);
app.use('/api/checklist',  checklistRouter);

// ── Health check ───────────────────────────────────────────────────────────────
app.get('/api/health', (_req, res) => {
  res.json({ status: 'ok', timestamp: new Date().toISOString() });
});

// ── 404 fallback ───────────────────────────────────────────────────────────────
app.use((_req, res) => {
  res.status(404).json({ error: 'Route not found' });
});

// ── Start ──────────────────────────────────────────────────────────────────────
app.listen(PORT, () => {
  console.log(`\n🚀  Job Toolkit API running at http://localhost:${PORT}`);
  console.log(`   Health: http://localhost:${PORT}/api/health\n`);
});
