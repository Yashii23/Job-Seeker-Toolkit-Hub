/**
 * Global error-handling middleware for Express.
 *
 * Catches unhandled errors thrown in route handlers and returns
 * a consistent JSON error response.
 */

// eslint-disable-next-line no-unused-vars
function errorHandler(err, req, res, next) {
  console.error("Unhandled error:", err);

  // Multer errors
  if (err.code === "LIMIT_FILE_SIZE") {
    return res.status(400).json({
      success: false,
      error: "File size exceeds the allowed limit.",
    });
  }

  if (err.code === "LIMIT_UNEXPECTED_FILE") {
    return res.status(400).json({
      success: false,
      error: 'Unexpected file field. Please use the "resume" field name.',
    });
  }

  // Syntax errors (malformed JSON body)
  if (err.type === "entity.parse.failed") {
    return res.status(400).json({
      success: false,
      error: "Invalid JSON in request body.",
    });
  }

  // Default 500
  res.status(err.status || 500).json({
    success: false,
    error:
      process.env.NODE_ENV === "production"
        ? "An internal server error occurred. Please try again later."
        : err.message || "Internal Server Error",
  });
}

module.exports = errorHandler;
