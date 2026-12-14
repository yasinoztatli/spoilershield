const jwt = require("jsonwebtoken");
const { JWT_SECRET } = require("../config");

// checks the "Authorization: Bearer <token>" header and puts the user on req.user
function requireAuth(req, res, next) {
  const header = req.headers.authorization;

  if (!header || !header.startsWith("Bearer ")) {
    return res.status(401).json({ error: "You need to log in first" });
  }

  const token = header.split(" ")[1];

  try {
    req.user = jwt.verify(token, JWT_SECRET);
    next();
  } catch (err) {
    // invalid or expired token
    return res.status(401).json({ error: "Invalid or expired token, please log in again" });
  }
}

module.exports = requireAuth;
