const {
  getAllRoles,
  getRoleDetails,
  analyzeResume,
} = require("../services/analyzerService");

const {
  validateFile,
  extractText,
  MAX_FILE_SIZE,
} = require("../utils/fileExtractor");

function formatFileSize(bytes) {
  if (bytes === 0) return "0 Bytes";
  const sizes = ["Bytes", "KB", "MB", "GB"];
  const i = Math.floor(Math.log(bytes) / Math.log(1024));
  return `${parseFloat((bytes / Math.pow(1024, i)).toFixed(2))} ${sizes[i]}`;
}

const getRoles = (req, res) => {
  try {
    const roles = getAllRoles();
    res.json({
      success: true,
      data: roles,
    });
  } catch (error) {
    console.error("Error fetching roles:", error);
    res.status(500).json({
      success: false,
      error: "Failed to fetch job roles. Please try again.",
    });
  }
};

const getRoleById = (req, res) => {
  try {
    const details = getRoleDetails(req.params.id);

    if (!details) {
      return res.status(404).json({
        success: false,
        error: `Role "${req.params.id}" not found.`,
      });
    }

    res.json({
      success: true,
      data: details,
    });
  } catch (error) {
    console.error("Error fetching role details:", error);
    res.status(500).json({
      success: false,
      error: "Failed to fetch role details. Please try again.",
    });
  }
};

const analyze = (req, res) => {
  try {
    const { role, resumeText } = req.body;

    if (!role) {
      return res.status(400).json({
        success: false,
        error: "Please select a target job role.",
      });
    }

    if (!resumeText || typeof resumeText !== "string" || !resumeText.trim()) {
      return res.status(400).json({
        success: false,
        error: "Resume text is required. Please paste your resume or upload a file.",
      });
    }

    const result = analyzeResume(resumeText, role);

    if (!result.success) {
      return res.status(400).json(result);
    }

    res.json(result);
  } catch (error) {
    console.error("Error analyzing resume:", error);
    res.status(500).json({
      success: false,
      error: "An unexpected error occurred during analysis. Please try again.",
    });
  }
};

const uploadResume = async (req, res) => {
  try {
    const file = req.file;

    // ── File validation ─────────────────────────────────────────
    const validation = validateFile(file);
    if (!validation.valid) {
      return res.status(400).json({
        success: false,
        error: validation.error,
      });
    }

    // ── Text extraction ─────────────────────────────────────────
    let extractedText;
    try {
      extractedText = await extractText(file.buffer, file.originalname);
    } catch (extractionError) {
      return res.status(422).json({
        success: false,
        error: `Text extraction failed: ${extractionError.message}`,
      });
    }

    // ── File metadata ───────────────────────────────────────────
    const fileInfo = {
      fileName: file.originalname,
      fileSize: file.size,
      fileSizeFormatted: formatFileSize(file.size),
      mimeType: file.mimetype,
    };

    // ── If no role, return text only ────────────────────────────
    const role = req.body.role;
    if (!role) {
      return res.json({
        success: true,
        data: {
          extractedText,
          file: fileInfo,
        },
      });
    }

    // ── Full analysis ───────────────────────────────────────────
    const result = analyzeResume(extractedText, role);
    if (!result.success) {
      return res.status(400).json(result);
    }

    // Attach file info to the response
    result.data.file = fileInfo;

    res.json(result);
  } catch (error) {
    // Handle Multer-specific errors
    if (error.code === "LIMIT_FILE_SIZE") {
      return res.status(400).json({
        success: false,
        error: `File size exceeds the ${(MAX_FILE_SIZE / (1024 * 1024)).toFixed(0)} MB limit.`,
      });
    }

    console.error("Error processing upload:", error);
    res.status(500).json({
      success: false,
      error: "Failed to process the uploaded file. Please try again.",
    });
  }
};

module.exports = {
  getRoles,
  getRoleById,
  analyze,
  uploadResume,
};
