# SpoilerShield

SpoilerShield is a theory board for movies and TV series where you don't get spoiled. Every theory is tagged with an episode (series) or a minute (movie). You set how far you have watched with the "My Current Progress" slider and the theories after that point are blurred. You can still open one with the "Reveal Spoiler Anyway" button.

Web Programming 2026 Final Project

GitHub: https://github.com/yasinoztatli/spoilershield

## Team

- Taha Yasin Öztatlı (250408800)
- Ali Yuşa Şenyurt (230408060)

## Technologies

- React + Vite, React Router, CSS
- Node.js + Express
- SQLite (better-sqlite3)
- bcryptjs and jsonwebtoken for login

## How to run

You need Node.js 22 or newer.

Clone the project:

```
git clone https://github.com/yasinoztatli/spoilershield.git
cd spoilershield
```

Backend (first terminal):

```
cd server
npm install
npm run seed
npm run dev
```

`npm run seed` creates the database and adds some example movies, series, users and theories. The backend runs on http://localhost:3000.

Frontend (second terminal):

```
cd client
npm install
npm run dev
```

Then open http://localhost:5173. Both terminals need to stay open.

You can log in with `taha`, `ali` or `demo`. The password is `demo123` for all of them.

## Tests

```
cd server
npm test
```

## API

| Method | URL | Login |
|---|---|---|
| GET | /api/health | no |
| POST | /api/auth/register | no |
| POST | /api/auth/login | no |
| GET | /api/media | no |
| GET | /api/media/:id | no |
| POST | /api/media | yes |
| GET | /api/posts?media_id=1 | no |
| GET | /api/posts/mine | yes |
| POST | /api/posts | yes |
| PUT | /api/posts/:id | yes (own posts) |
| DELETE | /api/posts/:id | yes (own posts) |

## Folders

- `client/src/pages` - Explore, theory board, My Posts, Login, Register and 404 pages
- `client/src/components` - Navbar, MediaCard, ProgressFilterBar, TheoryPostCard and the forms
- `server/routes` - auth, media and posts routes
- `server/middleware` - login check, logger and error handler
- `server/tests` - API tests
