# Job Seeker Toolkit Hub

A full-stack career management dashboard for job seekers. Features resume ATS scanning, interview tracking, portfolio readiness auditing, skill-gap notes, and a readiness summary report.

## Project Structure

```
Job-Seeker-Toolkit-Hub/
├── frontend/          React + Vite + TailwindCSS SPA
└── backend/           Express.js REST API (JSON file persistence)
```

## Quick Start

### 1. Start the Backend
```bash
cd backend
npm install
npm run dev
# → http://localhost:3001
```

### 2. Start the Frontend
```bash
cd frontend
npm install
npm run dev
# → http://localhost:5173
```

Open **http://localhost:5173** in your browser.

> The frontend Vite dev server proxies all `/api/*` requests to the backend automatically.
> If the backend is offline, the app still works with in-memory seed data.

## Tech Stack

| Layer | Technology |
|-------|-----------|
| Frontend | React 19, Vite 8, TailwindCSS 3, Framer Motion, Lucide |
| Backend | Node.js, Express 4 |
| Persistence | JSON files (via `backend/data/`) |
| Routing | React Router v7 |
