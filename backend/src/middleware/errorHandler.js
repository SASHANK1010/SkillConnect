export function errorHandler(error, req, res, next) {
  if (error.type === "entity.parse.failed") {
    return res.status(400).json({ message: "Invalid JSON in request body" });
  }

  if (error.code === "23505") {
    return res.status(409).json({ message: "Record already exists" });
  }

  const status = error.status || 500;
  if (status >= 500) {
    console.error(error);
  }

  return res.status(status).json({
    message: status < 500 ? error.message : "Something went wrong on the server",
  });
}
