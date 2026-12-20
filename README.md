# QuizGen AI

An AI-powered quiz generator. Enter a topic, a difficulty and a number of questions, and the app uses Google Gemini to create a multiple-choice quiz. You can review it, take it, get an automatic score, and keep a history of your attempts.

## Screenshots

| Landing page | Generate quiz |
|---|---|
| ![Landing](screenshots/landing.png) | ![Generate](screenshots/generate.png) |

| Taking a quiz | Results |
|---|---|
| ![Quiz](screenshots/quiz.png) | ![Results](screenshots/results.png) |

## Features

- Register, log in and log out (bcrypt password hashing, JWT in an httpOnly cookie)
- Forgot and reset password by email (one-time link, valid for 15 minutes)
- AI quiz generation through the backend (the API key never reaches the browser)
- Quiz preview with correct answers and explanations
- Interactive quiz: one question at a time, navigation panel, progress bar, confirmation before submit
- Scoring done on the server
- Results with a question-by-question review
- Dashboard with total quizzes, total attempts and recent quizzes
- My Quizzes (search, filter, view, start, delete) and Quiz History
- Profile and Settings (update details, change password, delete account)
- Each user can only access their own quizzes and results

## Tech stack

| Part | Technology |
|---|---|
| Frontend | React, Vite, Tailwind CSS, React Router, Axios, Lucide React |
| Backend | Node.js, Express |
| Database | PostgreSQL with Prisma ORM |
| AI | Google Gemini (`@google/genai`) |
| Auth | JWT (httpOnly cookie), bcrypt |
| Email | Nodemailer (Gmail) |
| Security | helmet, cors, express-rate-limit, express-validator |

## Prerequisites

- Node.js 20 or newer
- PostgreSQL installed and running
- A Gemini API key: https://aistudio.google.com
- A Gmail account with 2-Step Verification and an App Password: https://myaccount.google.com/apppasswords

## Getting started

### 1. Clone

```bash
git clone https://github.com/Ag-Pulkit6/quizgen-ai.git
cd quizgen-ai
```

### 2. Create the database

```bash
psql -U postgres -c "CREATE DATABASE ai_question_generator;"
```

### 3. Set up the server

```bash
cd server
npm install
```

Copy the example file and fill in your own values:

```bash
copy .env.example .env      # Windows
cp .env.example .env        # macOS / Linux
```

Create the tables and start the server:

```bash
npx prisma migrate deploy
npx prisma generate
npm run dev
```

The API runs on http://localhost:5000.

### 4. Set up the client

In a second terminal:

```bash
cd client
npm install
```

Create `client/.env`:

```
VITE_API_URL=http://localhost:5000/api
```

Start the app:

```bash
npm run dev
```

Open http://localhost:5173. Use exactly this address, because the server only allows this origin.

## Environment variables (`server/.env`)

| Variable | Purpose |
|---|---|
| `PORT` | Server port (default 5000) |
| `NODE_ENV` | `development` or `production` |
| `CLIENT_URL` | Frontend address, used for CORS and reset links |
| `DATABASE_URL` | PostgreSQL connection string, e.g. `postgresql://USER:PASSWORD@localhost:5432/ai_question_generator?schema=public` |
| `JWT_SECRET` | Long random string used to sign login tokens |
| `GEMINI_API_KEY` | Google Gemini API key |
| `EMAIL_USER` | Gmail address that sends reset emails |
| `EMAIL_PASS` | Gmail App Password (not your normal password) |
| `EMAIL_FROM` | Sender shown in emails, e.g. `QuizGen AI <you@gmail.com>` |

Never commit `.env` files. They are listed in `.gitignore`.

## API endpoints

All routes start with `/api`. Routes marked 🔒 require login.

### Auth

| Method | Route | Description |
|---|---|---|
| POST | `/auth/register` | Create an account |
| POST | `/auth/login` | Log in |
| POST | `/auth/logout` | Log out |
| GET | `/auth/me` 🔒 | Current user |
| PUT | `/auth/me` 🔒 | Update name and email |
| PUT | `/auth/password` 🔒 | Change password |
| DELETE | `/auth/me` 🔒 | Delete account |
| POST | `/auth/forgot-password` | Send a reset link by email |
| POST | `/auth/reset-password/:token` | Set a new password |

### Quizzes 🔒

| Method | Route | Description |
|---|---|---|
| POST | `/quizzes/generate` | Generate a quiz with AI |
| GET | `/quizzes` | List my quizzes |
| GET | `/quizzes/stats` | Dashboard statistics |
| GET | `/quizzes/:id` | Quiz with answers (review) |
| GET | `/quizzes/:id/attempt` | Quiz for taking (no answers) |
| DELETE | `/quizzes/:id` | Delete a quiz |
| POST | `/quizzes/:id/submit` | Submit answers and get scored |

### Attempts 🔒

| Method | Route | Description |
|---|---|---|
| GET | `/attempts` | Quiz history |
| GET | `/attempts/:id` | One attempt with full review |

### Other

| Method | Route | Description |
|---|---|---|
| GET | `/health` | Check that the API is running |

## Database models

`User`, `Quiz`, `Question`, `QuizAttempt` and `UserAnswer`, defined in `server/prisma/schema.prisma`. Deleting a user also deletes their quizzes, attempts and answers.

## Project structure

```
quizgen-ai/
├── client/                 React + Vite frontend
│   └── src/
│       ├── components/     Reusable UI pieces
│       ├── context/        Auth state
│       ├── layouts/        Public and app layouts
│       ├── pages/          One file per page
│       ├── services/       Axios instance
│       └── utils/          Form validators
└── server/                 Express backend
    ├── prisma/             Schema and migrations
    └── src/
        ├── config/         Env and Prisma client
        ├── controllers/    Request handlers
        ├── middleware/     Auth, validation, errors
        ├── routes/         API routes
        ├── services/       Gemini and email
        ├── utils/          Helpers
        └── validators/     Input rules
```

## Security notes

- The Gemini key, database password and email password live only in `server/.env`.
- Passwords are hashed with bcrypt. Reset tokens are stored hashed and expire after 15 minutes.
- Scoring happens on the server, so scores cannot be changed from the browser.
- Every quiz and attempt query is filtered by the logged-in user.

## Troubleshooting

| Problem | Fix |
|---|---|
| "Cannot reach the server" | Start the server, and open the app at exactly `http://localhost:5173` |
| CORS error in the console | `CLIENT_URL` in `server/.env` must match the address in your browser. Restart the server. |
| Prisma `EPERM` error on Windows | Stop all Node processes, then run `npx prisma generate` again |
| Reset email does not arrive | Check spam, and check that `EMAIL_PASS` is a Gmail App Password |
| Quiz generation fails | Check `GEMINI_API_KEY` and the server terminal for the error |

## Author

[Ag-Pulkit6](https://github.com/Ag-Pulkit6)