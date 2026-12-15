const express = require("express");
const db = require("../db");
const requireAuth = require("../middleware/auth");

const router = express.Router();

function findPostWithUser(id) {
  return db
    .prepare(
      `SELECT posts.*, users.username
       FROM posts
       JOIN users ON users.id = posts.user_id
       WHERE posts.id = ?`
    )
    .get(id);
}

// returns an error message, or null if the progress is valid for this title
function checkProgress(progress, media) {
  if (!Number.isInteger(progress) || progress < 1) {
    return "Episode/minute must be a positive number";
  }
  if (progress > media.total_units) {
    const unit = media.media_type === "Movie" ? "minutes" : "episodes";
    return `${media.title} only has ${media.total_units} ${unit}`;
  }
  return null;
}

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

  const media = db.prepare("SELECT * FROM media WHERE id = ?").get(media_id);
  if (!media) {
    return res.status(404).json({ error: "Title not found" });
  }

  const progressError = checkProgress(progress, media);
  if (progressError) {
    return res.status(400).json({ error: progressError });
  }

  const result = db
    .prepare(
      "INSERT INTO posts (user_id, media_id, progress_unit, heading, content) VALUES (?, ?, ?, ?, ?)"
    )
    .run(req.user.id, media_id, progress, heading, content);

  res.status(201).json(findPostWithUser(result.lastInsertRowid));
});

// posts of the logged in user, for the My Posts page
router.get("/mine", requireAuth, (req, res) => {
  const posts = db
    .prepare(
      `SELECT posts.*, media.title, media.media_type
       FROM posts
       JOIN media ON media.id = posts.media_id
       WHERE posts.user_id = ?
       ORDER BY posts.created_at DESC`
    )
    .all(req.user.id);

  res.json(posts);
});

router.put("/:id", requireAuth, (req, res) => {
  const post = db.prepare("SELECT * FROM posts WHERE id = ?").get(req.params.id);
  if (!post) {
    return res.status(404).json({ error: "Post not found" });
  }
  if (post.user_id !== req.user.id) {
    return res.status(403).json({ error: "You can only edit your own posts" });
  }

  const { heading, content } = req.body;
  const progress = Number(req.body.progress_unit);

  if (!heading || !content) {
    return res.status(400).json({ error: "Heading and content are required" });
  }

  const media = db.prepare("SELECT * FROM media WHERE id = ?").get(post.media_id);
  const progressError = checkProgress(progress, media);
  if (progressError) {
    return res.status(400).json({ error: progressError });
  }

  db.prepare("UPDATE posts SET progress_unit = ?, heading = ?, content = ? WHERE id = ?").run(
    progress,
    heading,
    content,
    post.id
  );

  res.json(findPostWithUser(post.id));
});

router.delete("/:id", requireAuth, (req, res) => {
  const post = db.prepare("SELECT * FROM posts WHERE id = ?").get(req.params.id);
  if (!post) {
    return res.status(404).json({ error: "Post not found" });
  }
  if (post.user_id !== req.user.id) {
    return res.status(403).json({ error: "You can only delete your own posts" });
  }

  db.prepare("DELETE FROM posts WHERE id = ?").run(post.id);
  res.json({ message: "Post deleted" });
});

module.exports = router;
