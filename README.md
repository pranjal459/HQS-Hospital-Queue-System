# 🏥 HQS: Hospital Queue System

Online token booking and live queue management for hospitals. Patients book a token from their phone and track their turn, while staff manage the queue from a dashboard.

**Live demo:** https://hqs-hospital-queue-system.vercel.app

> The backend runs on a free plan, so the first request may take about a minute.
> This is a demo project. Do not enter real patient data.

## Features

- Token booking through a form or a built-in chat assistant
- Normal, elderly and emergency priority, with emergencies called first
- QR code and status page with queue position and estimated wait
- Live display board with a chime when a token is called
- Staff dashboard to call, complete and skip tokens
- Admin dashboard for hospitals, departments, staff and analytics
- Optional SMS notifications through Twilio

## Tech stack

| Layer | Technology |
|---|---|
| Frontend | React, Vite, Tailwind CSS |
| Backend | Node.js, Express, Socket.io |
| Database | MongoDB (Mongoose) |
| Token counters | Redis |
| Authentication | JWT, bcrypt |
| Hosting | Vercel (frontend), Render (backend), MongoDB Atlas, Upstash |

## Project structure

```
├── backend/     API, database models, seed and daily reset scripts
├── frontend/    React app (pages and components)
└── docker-compose.yml
```

## Run locally

You need Node.js 20, MongoDB and Redis.

```bash
git clone https://github.com/pranjal459/HQS-Hospital-Queue-System.git
cd HQS-Hospital-Queue-System
```

Backend:

```bash
cd backend
npm install
npm run seed     # creates the hospital, departments and staff accounts
npm run dev      # http://localhost:5000
```

Frontend, in a second terminal:

```bash
cd frontend
npm install
npm run dev      # http://localhost:5173
```

Set your own staff passwords in `backend/seed.js` before seeding.

With Docker, run `docker compose up --build` and open `http://localhost:3000`. Seed once with `docker compose exec backend npm run seed`.

## Environment variables

| Variable | Where | Purpose |
|---|---|---|
| `MONGO_URI` | backend | MongoDB connection string |
| `REDIS_URL` | backend | Redis connection string |
| `JWT_SECRET` | backend | Secret for signing login tokens |
| `TWILIO_ACCOUNT_SID`, `TWILIO_AUTH_TOKEN`, `TWILIO_FROM` | backend | Optional, for SMS |
| `VITE_API_BASE` | frontend | Backend URL, without a trailing slash |

## Pages

| Route | Purpose |
|---|---|
| `/patient` | Book a token |
| `/token-status` | Check queue status |
| `/display` | Public display board |
| `/staff/login` | Staff and admin login |
| `/staff/dashboard` | Manage the queue |
| `/admin` | Administration |

## Known limitations

- The token status page shows the patient's name to anyone who knows the token number and department ID.
- Staff access is not restricted to their assigned department.
- The daily reset script has to be scheduled separately, and it deletes all tokens.
