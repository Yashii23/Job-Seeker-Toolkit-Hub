const express = require('express');
const { readCollection, writeCollection } = require('../db');

const router = express.Router();
const COL = 'notes';

/** GET /api/notes — list all */
router.get('/', (_req, res) => {
  res.json(readCollection(COL));
});

/** POST /api/notes — create */
router.post('/', (req, res) => {
  const list = readCollection(COL);
  const newNote = {
    ...req.body,
    id:   Math.random().toString(36).substring(2, 9),
    date: 'Just now',
  };
  list.unshift(newNote);
  writeCollection(COL, list);
  res.status(201).json(newNote);
});

/** PUT /api/notes/:id — update */
router.put('/:id', (req, res) => {
  const list = readCollection(COL);
  const idx  = list.findIndex((n) => n.id === req.params.id);
  if (idx === -1) return res.status(404).json({ error: 'Note not found' });

  list[idx] = { ...list[idx], ...req.body, id: req.params.id };
  writeCollection(COL, list);
  res.json(list[idx]);
});

/** DELETE /api/notes/:id — remove */
router.delete('/:id', (req, res) => {
  const list    = readCollection(COL);
  const deleted = list.find((n) => n.id === req.params.id);
  if (!deleted) return res.status(404).json({ error: 'Note not found' });

  writeCollection(COL, list.filter((n) => n.id !== req.params.id));
  res.json({ success: true, deleted });
});

module.exports = router;
