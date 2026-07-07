/**
 * File text extraction utilities.
 *
 * Supports:
 *   .pdf  → pdf-parse
 *   .docx → mammoth
 *   .txt  → Buffer.toString()
 */

const fs = require("fs");
const path = require("path");
const PDFParser = require("pdf2json");
const mammoth = require("mammoth");

/** Allowed MIME types and extensions */
const ALLOWED_EXTENSIONS = [".pdf", ".txt", ".docx"];
const ALLOWED_MIME_TYPES = [
  "application/pdf",
  "text/plain",
  "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
];

/** Maximum file size in bytes (5 MB) */
const MAX_FILE_SIZE = 5 * 1024 * 1024;

/**
 * Validate that a file is supported (extension, MIME type, size).
 *
 * @param {Object} file - Multer file object
 * @returns {{ valid: boolean, error?: string }}
 */
function validateFile(file) {
  if (!file) {
    return { valid: false, error: "No file uploaded." };
  }

  const ext = path.extname(file.originalname).toLowerCase();

  if (!ALLOWED_EXTENSIONS.includes(ext)) {
    return {
      valid: false,
      error: `Unsupported file format "${ext}". Accepted formats: ${ALLOWED_EXTENSIONS.join(", ")}`,
    };
  }

  if (!ALLOWED_MIME_TYPES.includes(file.mimetype)) {
    return {
      valid: false,
      error: `Unsupported file type "${file.mimetype}".`,
    };
  }

  if (file.size > MAX_FILE_SIZE) {
    const limitMB = (MAX_FILE_SIZE / (1024 * 1024)).toFixed(0);
    return {
      valid: false,
      error: `File size exceeds the ${limitMB} MB limit.`,
    };
  }

  return { valid: true };
}

/**
 * Extract plain text from a file buffer based on its extension.
 *
 * @param {Buffer} buffer   - File buffer
 * @param {string} filename - Original filename (used to determine type)
 * @returns {Promise<string>} Extracted text
 * @throws {Error} If extraction fails
 */
async function extractText(buffer, filename) {
  const ext = path.extname(filename).toLowerCase();

  switch (ext) {
    case ".pdf":
      return extractFromPDF(buffer);
    case ".docx":
      return extractFromDOCX(buffer);
    case ".txt":
      return extractFromTXT(buffer);
    default:
      throw new Error(`Unsupported file extension: ${ext}`);
  }
}

async function extractFromPDF(buffer) {
  return new Promise((resolve, reject) => {
    try {
      const pdfParser = new PDFParser(this, 1);

      pdfParser.on("pdfParser_dataError", errData => {
        reject(new Error(`Failed to parse PDF: ${errData.parserError}`));
      });

      pdfParser.on("pdfParser_dataReady", () => {
        const text = pdfParser.getRawTextContent();
        if (!text || text.trim().length === 0) {
          reject(new Error("Could not extract text from this PDF. It may be image-based."));
        } else {
          resolve(text);
        }
      });

      pdfParser.parseBuffer(buffer);
    } catch (error) {
      reject(new Error(`Failed to parse PDF: ${error.message}`));
    }
  });
}

/**
 * Extract text from a DOCX buffer.
 * @param {Buffer} buffer
 * @returns {Promise<string>}
 */
async function extractFromDOCX(buffer) {
  try {
    const result = await mammoth.extractRawText({ buffer });
    const text = result.value;

    if (!text || text.trim().length === 0) {
      throw new Error("Could not extract text from this DOCX file.");
    }

    return text;
  } catch (error) {
    if (error.message.includes("Could not extract")) throw error;
    throw new Error(`Failed to parse DOCX: ${error.message}`);
  }
}

/**
 * Extract text from a plain text buffer.
 * @param {Buffer} buffer
 * @returns {Promise<string>}
 */
async function extractFromTXT(buffer) {
  const text = buffer.toString("utf-8");

  if (!text || text.trim().length === 0) {
    throw new Error("The uploaded text file is empty.");
  }

  return text;
}

module.exports = {
  validateFile,
  extractText,
  ALLOWED_EXTENSIONS,
  MAX_FILE_SIZE,
};
