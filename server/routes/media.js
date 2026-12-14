const express = require("express");
const db = require("../db");
const requireAuth = require("../middleware/auth");

const router = express.Router();

// all titles together with how many theories each one has
router.get("/", (req, res) => {
  const media = db
    .prepare(
      `SELECT media.*, COUNT(posts.id) AS theory_count
       FROM media
       LEFT JOIN posts ON posts.media_id = media.id
       GROUP BY media.id
       ORDER BY media.title`
    )
    .all();

  res.json(media);
});

router.get("/:id", (req, res) => {
  const media = db.prepare("SELECT * FROM media WHERE id = ?").get(req.params.id);

  if (!media) {
    return res.status(404).json({ error: "Title not found" });
  }

  res.json(media);
});

router.post("/", requireAuth, (req, res) => {
  const { title, media_type } = req.body;
  const totalUnits = Number(req.body.total_units);

  if (!title || !media_type) {
    return res.status(400).json({ error: "Title and type are required" });
  }
  if (media_type !== "Movie" && media_type !== "TV Series") {
    return res.status(400).json({ error: "Type must be Movie or TV Series" });
  }
  if (!Number.isInteger(totalUnits) || totalUnits < 1) {
    return res.status(400).json({ error: "Total episodes/minutes must be a positive number" });
  }

  const result = db
    .prepare("INSERT INTO media (title, media_type, total_units, created_by) VALUES (?, ?, ?, ?)")
    .run(title, media_type, totalUnits, req.user.id);

  const media = db.prepare("SELECT * FROM media WHERE id = ?").get(result.lastInsertRowid);
  res.status(201).json(media);
});

module.exports = router;
