const express = require("express");
const db = require("../db");
const requireAuth = require("../middleware/auth");

const router = express.Router();

// theories of one title, e.g. GET /api/posts?media_id=1
router.get("/", (req, res) => {
  const mediaId = req.query.media_id;

  if (!mediaId) {
    return res.status(400).json({ error: "media_id is required" });
  }

  const posts = db
    .prepare(
      `SELECT posts.*, users.username
       FROM posts
       JOIN users ON users.id = posts.user_id
       WHERE posts.media_id = ?
       ORDER BY posts.progress_unit, posts.created_at`
    )
    .all(mediaId);

  res.json(posts);
});

router.post("/", requireAuth, (req, res) => {
  const { media_id, heading, content } = req.body;
  const progress = Number(req.body.progress_unit);

  if (!media_id || !heading || !content) {
    return res.status(400).json({ error: "Title, heading and content are required" });
  }
  if (!Number.isInteger(progress) || progress < 1) {
    return res.status(400).json({ error: "Episode/minute must be a positive number" });
  }

  const media = db.prepare("SELECT * FROM media WHERE id = ?").get(media_id);
  if (!media) {
    return res.status(404).json({ error: "Title not found" });
  }

  const result = db
    .prepare(
      "INSERT INTO posts (user_id, media_id, progress_unit, heading, content) VALUES (?, ?, ?, ?, ?)"
    )
    .run(req.user.id, media_id, progress, heading, content);

  const post = db
    .prepare(
      `SELECT posts.*, users.username
       FROM posts
       JOIN users ON users.id = posts.user_id
       WHERE posts.id = ?`
    )
    .get(result.lastInsertRowid);

  res.status(201).json(post);
});

module.exports = router;
