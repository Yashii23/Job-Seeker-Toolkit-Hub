/**
 * db.js — lightweight JSON-file persistence helper
 *
 * Each "collection" is stored as a JSON array in ./data/<name>.json.
 * All operations are synchronous for simplicity; this is fine for a
 * single-user dev/local tool.
 */

const fs   = require('fs');
const path = require('path');

const DATA_DIR = path.join(__dirname, 'data');

/** Read a JSON collection file. Returns [] if file is missing or empty. */
function readCollection(name) {
  const file = path.join(DATA_DIR, `${name}.json`);
  try {
    const raw = fs.readFileSync(file, 'utf8');
    return JSON.parse(raw) || [];
  } catch {
    return [];
  }
}

/** Persist a collection back to disk. */
function writeCollection(name, data) {
  const file = path.join(DATA_DIR, `${name}.json`);
  fs.writeFileSync(file, JSON.stringify(data, null, 2), 'utf8');
}

module.exports = { readCollection, writeCollection };
