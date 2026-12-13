// express treats a middleware with 4 params as an error handler
function errorHandler(err, req, res, next) {
  console.error(err.message);
  res.status(500).json({ error: "Something went wrong" });
}

module.exports = errorHandler;
