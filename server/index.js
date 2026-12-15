const express = require("express");
const logger = require("./middleware/logger");
const errorHandler = require("./middleware/errorHandler");
const db = require("./db");
const authRoutes = require("./routes/auth");
const mediaRoutes = require("./routes/media");
const postRoutes = require("./routes/posts");

const app = express();
const PORT = 3000;

app.use(express.json());
app.use(logger);

app.get("/api/health", (req, res) => {
  const result = db.prepare("SELECT COUNT(*) AS count FROM media").get();
  res.json({ status: "ok", mediaCount: result.count });
});

app.use("/api/auth", authRoutes);
app.use("/api/media", mediaRoutes);
app.use("/api/posts", postRoutes);

// any route that didn't match above
app.use((req, res) => {
  res.status(404).json({ error: "Not found" });
});

// error handler has to be registered last
app.use(errorHandler);

// only listen when started with "node index.js", tests start their own server
if (require.main === module) {
  app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

module.exports = app;
