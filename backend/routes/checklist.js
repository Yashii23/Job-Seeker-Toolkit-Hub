const express = require('express');
const { readCollection, writeCollection } = require('../db');

const router = express.Router();
const COL = 'checklist';

/** GET /api/checklist — list all items */
router.get('/', (_req, res) => {
  res.json(readCollection(COL));
});

/** PUT /api/checklist/:id — toggle / update a single item */
router.put('/:id', (req, res) => {
  const list = readCollection(COL);
  // id may be numeric (original seed) or string
  const idx = list.findIndex(
    (i) => String(i.id) === String(req.params.id)
  );
  if (idx === -1) return res.status(404).json({ error: 'Checklist item not found' });

  list[idx] = { ...list[idx], ...req.body, id: list[idx].id };
  writeCollection(COL, list);
  res.json(list[idx]);
});

module.exports = router;
