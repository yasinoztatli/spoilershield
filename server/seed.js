const bcrypt = require("bcryptjs");
const db = require("./db");

// clear old data so the seed can be run again any time
db.exec(`
  DELETE FROM posts;
  DELETE FROM media;
  DELETE FROM users;
  DELETE FROM sqlite_sequence;
`);

// demo users (ids 1, 2, 3), all with the password "demo123"
const users = ["taha", "ali", "demo"];
const passwordHash = bcrypt.hashSync("demo123", 10);

const insertUser = db.prepare(
  "INSERT INTO users (username, email, password_hash) VALUES (?, ?, ?)"
);
for (const username of users) {
  insertUser.run(username, username + "@example.com", passwordHash);
}

const mediaList = [
  {
    title: "Severance",
    type: "TV Series",
    total: 19,
    posts: [
      { user: 1, progress: 3, heading: "What the numbers actually mean", content: "I noticed that the numbers seem to react to the workers' moods. Maybe the job is less about data and more about feelings." },
      { user: 2, progress: 4, heading: "The break room feels off", content: "Every scene in the break room is filmed differently from the rest of the office. I think the show is hinting at something bigger there." },
      { user: 3, progress: 9, heading: "Someone on the outside knows", content: "I'm pretty sure one of the outie characters knows much more than they admit. Watch how they react when the company is mentioned." },
      { user: 1, progress: 15, heading: "The building is bigger than we think", content: "The new hallways in season 2 make me think the office is way bigger than the show first suggested." },
    ],
  },
  {
    title: "Breaking Bad",
    type: "TV Series",
    total: 62,
    posts: [
      { user: 2, progress: 2, heading: "Chemistry as a metaphor", content: "Every chemistry lesson Walt gives seems to describe what is happening to him as a person." },
      { user: 1, progress: 10, heading: "Watch the colors", content: "The colors of the clothes change depending on how a character is doing. Pay attention to it from now on." },
      { user: 3, progress: 35, heading: "Who is really in control?", content: "In the middle seasons it feels like the business partners are testing each other all the time." },
      { user: 2, progress: 58, heading: "The ending was set up early", content: "A lot of small details from the first season come back near the end. Rewatch the pilot after finishing." },
    ],
  },
  {
    title: "Dark",
    type: "TV Series",
    total: 26,
    posts: [
      { user: 3, progress: 1, heading: "Keep track of the families", content: "There are four families and it gets confusing fast. I started drawing a family tree after the first episode." },
      { user: 1, progress: 5, heading: "The cave is the key", content: "Everything important seems to happen around the cave. I think it connects more than just places." },
      { user: 2, progress: 14, heading: "Different time, same people", content: "Some characters look a lot like other characters. I don't think that's a coincidence." },
    ],
  },
  {
    title: "Inception",
    type: "Movie",
    total: 148,
    posts: [
      { user: 1, progress: 20, heading: "Remember the dream rules", content: "The first part of the film explains the rules really carefully. Remember them, they all matter later." },
      { user: 3, progress: 75, heading: "The music is a clue", content: "The song they use to wake up shows up slowed down in the soundtrack. Listen to the background music again." },
      { user: 2, progress: 140, heading: "About the last scene", content: "People still argue about the final shot. I think the answer is in what the main character is looking at." },
    ],
  },
  {
    title: "Interstellar",
    type: "Movie",
    total: 169,
    posts: [
      { user: 2, progress: 30, heading: "The bookshelf is not random", content: "The strange things happening in the bedroom at the start of the movie are there for a reason." },
      { user: 1, progress: 90, heading: "Time is the real enemy", content: "Every decision on the planets is really about time, not distance." },
      { user: 3, progress: 155, heading: "It all connects back", content: "The ending ties back to the very first scene. Rewatch the opening after this." },
    ],
  },
  {
    title: "The Prestige",
    type: "Movie",
    total: 130,
    posts: [
      { user: 3, progress: 15, heading: "Every trick has three parts", content: "The film tells you how to watch it in the first few minutes. Keep those three parts in mind." },
      { user: 2, progress: 70, heading: "Two kinds of obsession", content: "Both magicians give up something important for their tricks, but in very different ways." },
      { user: 1, progress: 120, heading: "Hidden in plain sight", content: "Most of the twist was shown to us earlier, we just weren't looking." },
    ],
  },
];

const insertMedia = db.prepare(
  "INSERT INTO media (title, media_type, total_units, created_by) VALUES (?, ?, ?, ?)"
);
const insertPost = db.prepare(
  "INSERT INTO posts (user_id, media_id, progress_unit, heading, content) VALUES (?, ?, ?, ?, ?)"
);

for (const media of mediaList) {
  const result = insertMedia.run(media.title, media.type, media.total, 1);

  for (const post of media.posts) {
    insertPost.run(post.user, result.lastInsertRowid, post.progress, post.heading, post.content);
  }
}

console.log("Database seeded");
