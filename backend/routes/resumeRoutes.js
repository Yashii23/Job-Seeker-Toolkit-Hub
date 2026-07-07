/**
 * Resume API Routes
 *
 * Endpoints:
 *   GET  /api/resume/roles        → List available roles
 *   GET  /api/resume/roles/:id    → Get role details + categorized keywords
 *   POST /api/resume/analyze      → Analyze pasted resume text
 *   POST /api/resume/upload       → Upload resume file & analyze
 */

const express = require("express");
const multer = require("multer");
const { MAX_FILE_SIZE } = require("../utils/fileExtractor");

const {
  getRoles,
  getRoleById,
  analyze,
  uploadResume,
} = require("../controllers/resumeController");

const router = express.Router();

// ── Multer config: store files in memory (no disk writes) ─────────────
const upload = multer({
  storage: multer.memoryStorage(),
  limits: { fileSize: MAX_FILE_SIZE },
});

// ─────────────────────────────────────────────────────────────────────────
// API Routes
// ─────────────────────────────────────────────────────────────────────────

router.get("/roles", getRoles);
router.get("/roles/:id", getRoleById);
router.post("/analyze", analyze);
router.post("/upload", upload.single("resume"), uploadResume);

module.exports = router;
