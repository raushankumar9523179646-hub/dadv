# COVID Analysis Platform

Full-stack project with React auth pages, Express API, and PostgreSQL.

## Project structure

```
covid-analysis/
├── backend/          # Express API + PostgreSQL
├── frontend/         # React login/signup + dashboard
├── data/
├── notebooks/
└── models/
```

## Prerequisites

- Node.js 18+
- PostgreSQL running locally (Postgres.app, Homebrew, or Docker)

## Database setup

1. Copy backend env file:

```bash
cp backend/.env.example backend/.env
```

2. Update `DATABASE_URL` in `backend/.env` if your PostgreSQL username/password differ:

```
DATABASE_URL=postgresql://postgres:postgres@localhost:5432/covid_analysis
```

3. Create database and tables:

```bash
cd backend
npm install
npm run db:create
npm run db:init
```

## Run the app

Terminal 1 — backend:

```bash
cd backend
npm run dev
```

Terminal 2 — frontend:

```bash
cd frontend
npm install
npm run dev
```

Open:

- Login: http://localhost:5173/login
- Sign up: http://localhost:5173/signup

## API endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/auth/signup` | Create account |
| POST | `/api/auth/login` | Sign in |
| GET | `/api/auth/me` | Current user (Bearer token) |
| GET | `/api/health` | Health check |

### Example signup request

```bash
curl -X POST http://localhost:3001/api/auth/signup \
  -H "Content-Type: application/json" \
  -d '{"name":"Jane Doe","email":"jane@example.com","password":"password123"}'
```

## Auth flow

1. User signs up or logs in from the frontend.
2. Backend validates input, hashes passwords with bcrypt, and stores users in PostgreSQL.
3. Backend returns a JWT token.
4. Frontend saves the token in `localStorage` and sends it on protected requests.
5. Dashboard verifies the token via `/api/auth/me`.
