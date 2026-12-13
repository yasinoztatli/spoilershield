// logs every incoming request, e.g. "GET /api/health"
function logger(req, res, next) {
  console.log(`${req.method} ${req.url}`);
  next();
}

module.exports = logger;
