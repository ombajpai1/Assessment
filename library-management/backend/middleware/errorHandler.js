export function notFound(req, res) {
  res.status(404).json({
    success: false,
    message: `Route not found: ${req.method} ${req.originalUrl}`
  });
}

export function errorHandler(error, req, res, next) {
  console.error(error);

  if (error.name === "ValidationError") {
    const messages = Object.values(error.errors).map((item) => item.message);
    return res.status(400).json({ success: false, message: messages.join(" ") });
  }

  if (error.name === "CastError") {
    return res.status(400).json({ success: false, message: "Invalid data supplied." });
  }

  res.status(error.status || 500).json({
    success: false,
    message: error.message || "Internal server error."
  });
}
