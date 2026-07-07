const express = require('express');
const { readCollection, writeCollection } = require('../db');

const router = express.Router();
const COL = 'interviews';

/** GET /api/interviews — list all */
router.get('/', (_req, res) => {
  res.json(readCollection(COL));
});

/** POST /api/interviews — create */
router.post('/', (req, res) => {
  const list = readCollection(COL);
  const newItem = {
    ...req.body,
    id: Math.random().toString(36).substring(2, 9),
  };
  list.unshift(newItem);
  writeCollection(COL, list);
  res.status(201).json(newItem);
});

/** PUT /api/interviews/:id — update */
router.put('/:id', (req, res) => {
  const list = readCollection(COL);
  const idx  = list.findIndex((i) => i.id === req.params.id);
  if (idx === -1) return res.status(404).json({ error: 'Interview not found' });

  list[idx] = { ...list[idx], ...req.body, id: req.params.id };
  writeCollection(COL, list);
  res.json(list[idx]);
});

/** DELETE /api/interviews/:id — remove */
router.delete('/:id', (req, res) => {
  const list    = readCollection(COL);
  const deleted = list.find((i) => i.id === req.params.id);
  if (!deleted) return res.status(404).json({ error: 'Interview not found' });

  writeCollection(COL, list.filter((i) => i.id !== req.params.id));
  res.json({ success: true, deleted });
});

module.exports = router;
