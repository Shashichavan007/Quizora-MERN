# Quizora — Mini Online Test App (MERN)

A responsive technical-assessment platform with secure student authentication, randomized questions, a 10-minute timer, detailed answer reviews and attempt history. Includes a role-protected bonus admin question bank.

LINK- https://quizora-vv3j.onrender.com/

**Stack:** MongoDB + Mongoose · Express · React + Vite · Node.js 22+

## Features

- Student registration and login with email/password, bcrypt hashing and HTTP-only JWT session cookies.
- 10 unique multiple-choice questions sampled from MongoDB for each attempt; 24 seeded technical questions.
- Server-authoritative 10-minute countdown, automatically scored on expiry, with answers saved as they are selected. Refreshing does not restart the timer.
- Question navigator, answer clearing, temporary review flags, progress indicator, submit confirmation and mobile-responsive screens.
- Server-side grading (one mark per correct answer; wrong and unanswered answers earn zero), correct/incorrect/unanswered breakdown, answer explanations and review filters.
- Persistent attempt history, scores, dates, average and personal best.
- Optional administrator role for adding questions with four options, topic, difficulty and an explanation.
- Single active assessment per user; immutable question snapshots; correct answers are withheld from the active-test response. Atomic revision checks prevent conflicting submissions from dropping saved answers.

## Run locally

Prerequisites: Node.js 22+, npm and a running MongoDB server or MongoDB Atlas database.

```bash
npm install
```

Copy `server/.env.example` to `server/.env`. On Windows PowerShell:

```powershell
Copy-Item server/.env.example server/.env
```

On macOS/Linux:

```bash
cp server/.env.example server/.env
```

Set `MONGODB_URI` to your MongoDB URI and `JWT_SECRET` to a new random secret (32+ characters). Generate one with:

```bash
node -e "console.log(require('node:crypto').randomBytes(48).toString('hex'))"
```

Keep `SEED_ON_START=true` so the initial question bank is created automatically. Alternatively, run `npm run seed`.

```bash
npm run dev
```

Open **http://localhost:5173**. Express runs on port 5000 and Vite proxies `/api` to Express. Keep `PORT=5000` in development unless you also change the Vite proxy. Sign up as a student and start an assessment.

Run the dependency-free backend logic tests:

```bash
npm test
```

To build and serve React from Express (set `NODE_ENV=development` for local HTTP):

```bash
npm run build
npm start
```

Open http://localhost:5000.

## Bonus admin

In `server/.env`, set `ADMIN_EMAIL` to a new email and `ADMIN_PASSWORD` to a strong password. Run:

```bash
npm run admin
```

Remove the admin credentials from `.env` afterwards. Sign in using that email and password to access the Question bank. Public signup always creates a student, even if a role is supplied in the request.

## Deploy on Render

The project contains `render.yaml` for a single web service serving both the React build and Express API. A single origin simplifies authentication and avoids cross-origin cookie configuration.

1. Create a MongoDB Atlas database, a database user, and an appropriate network access rule for your hosting environment. Copy the application connection URI and specify the database name `quizora`. Keep the URI private.
2. Push this repository to GitHub. Make it publicly accessible if the assignment requires a public code link; never commit `server/.env` or credentials.
3. In Render, create a Blueprint from the repository (or create a Node Web Service manually). Enter your `MONGODB_URI` when prompted. The blueprint generates a JWT secret, enables question seeding, and sets production mode. Choose an available service plan suitable for the assignment.
4. For a manual Web Service, use build command `npm install --include=dev && npm run build`, start command `npm start`, and environment variables `MONGODB_URI`, `JWT_SECRET`, `NODE_ENV=production`, `SEED_ON_START=true`, `TRUST_PROXY=1`, and `NODE_VERSION=22.16.0`. The service reads its port from the platform.
5. Open the assigned HTTPS URL. Verify `/api/health` returns `{"status":"ok"}`. Register a student, complete an assessment, and check history from a new browser session.
6. If you want an admin in the hosted database, use `npm run admin` locally with a temporary environment pointing at the hosted MongoDB and a dedicated admin email/password. Remove those credentials immediately afterwards. Do not share your admin password in a public README.

Render: https://render.com/ · Atlas: https://www.mongodb.com/atlas · GitHub: https://github.com/new

## Architecture

- **Frontend (`client/`)**: React 19 + Vite single-page application using hash routing (`#/`, `#/test/:id`, `#/result/:id`, `#/history`, `#/admin`), custom responsive CSS, and inline SVG icons. In development, Vite proxies `/api` requests to Express on port `5000`; in production, Express serves the built `client/dist/` bundle on a single origin.
- **Backend (`server/src/`)**: Express 5 REST API secured with `helmet`, `express-rate-limit`, cross-site `sec-fetch-site` guard, bcrypt password hashing (cost 12), and `httpOnly` `SameSite=Strict` JWT session cookies.
- **Database (`MongoDB + Mongoose`)**: Three collections — `User`, `Question` (24 seeded technical MCQs), and `Attempt` (single `in_progress` attempt partial unique index per user, immutable question snapshots, and optimistic `revision` compare-and-swap on submission).

## Screenshots

| Authentication | Student Dashboard |
|---|---|
| ![Authentication](docs/screenshots/auth.png) | ![Dashboard](docs/screenshots/dashboard.png) |

| Active Assessment | Result & Explanations |
|---|---|
| ![Exam](docs/screenshots/exam.png) | ![Result](docs/screenshots/result.png) |

| Attempt History | Admin Question Bank |
|---|---|
| ![History](docs/screenshots/history.png) | ![Admin](docs/screenshots/admin.png) |

## Project structure

```text
client/            React screens, Vite config, responsive styles
docs/screenshots/  Verified UI screenshots
server/src/        Express API, auth, DB connector, schemas, grading, seeds and admin CLI
server/test/       Node unit tests
scripts/dev.mjs    Start both services in development
render.yaml        Render deployment blueprint
```

## API overview

| Method | Endpoint | Purpose |
|---|---|---|
| POST | `/api/auth/signup`, `/api/auth/login` | Register/sign in |
| GET | `/api/auth/me` | Current user |
| POST | `/api/auth/logout` | Clear session |
| POST | `/api/tests/start` | Create or resume attempt |
| GET | `/api/tests/:id` | Active questions or submitted result |
| PUT | `/api/tests/:id/answers` | Save a single answer or clear it |
| POST | `/api/tests/:id/submit` | Finalize and grade attempt |
| GET | `/api/tests/history?page=1` | Paginated scores and statistics |
| GET/POST | `/api/admin/questions` | List/add questions (admin only) |

## Timer design

The database stores `startedAt`, `deadline` and acknowledged answers. The UI computes a countdown using the server timestamp and monotonic elapsed time. At zero it calls the submission endpoint. The server rejects late answer saves and finalizes expired attempts on access, plus a periodic background sweep while the server is running. If a hosting service sleeps, an overdue attempt is finalized when the service wakes and the attempt is accessed. A timed-out attempt uses its original deadline as its submission timestamp. Answers must reach the server before the deadline; a failed or offline save is not counted. Flags are temporary UI-only review markers.

## Validation / submission checklist

See [TESTING.md](TESTING.md) for manual acceptance scenarios. Unit tests cover grading, the timer boundary, response serialization and seed data; they do not replace a real browser and MongoDB integration test. After you install dependencies, commit the generated `package-lock.json` for repeatable installations. Verify the hosted application before sharing it with recruiters.

## Author

**Shashikant Chavan** · GitHub: [@Shashichavan007](https://github.com/Shashichavan007)

---

Submission: share the GitHub repository URL and the actual live deployment URL after successfully deploying. The code package itself does not create or host either URL.
