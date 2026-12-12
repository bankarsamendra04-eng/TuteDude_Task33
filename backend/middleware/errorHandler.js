/**
 * Handle requests to undefined routes.
 */
function notFoundHandler(req, res) {
  res.status(404).json({
    error: 'Not Found',
    message: `Route '${req.method} ${req.originalUrl}' was not found.`,
  });
}

/**
 * Centralized Express error-handling middleware.
 */
function errorHandler(err, _req, res, _next) {
  if (err instanceof SyntaxError && err.status === 400 && 'body' in err) {
    return res.status(400).json({
      error: 'Bad Request',
      message: 'Invalid JSON payload in request body.',
    });
  }

  if (err.name === 'CastError') {
    return res.status(400).json({
      error: 'Bad Request',
      message: 'Invalid task ID format.',
    });
  }

  if (err.name === 'ValidationError') {
    return res.status(400).json({
      error: 'Validation Error',
      message: err.message,
    });
  }

  console.error('Unhandled server error:', err);
  return res.status(500).json({
    error: 'Internal Server Error',
    message: 'An unexpected server error occurred. Please try again later.',
  });
}

module.exports = {
  notFoundHandler,
  errorHandler,
};
