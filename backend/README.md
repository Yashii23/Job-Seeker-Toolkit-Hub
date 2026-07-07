# Job Seeker Toolkit Hub — Backend

Express.js REST API that persists data to local JSON files.

## Setup

```bash
cd backend
npm install
npm run dev      # nodemon — auto-restarts on file change
# or
npm start        # plain node
```

Server runs on **http://localhost:3001** by default.

## Endpoints

| Method | Path | Description |
|--------|------|-------------|
| GET | `/api/health` | Health check |
| GET | `/api/interviews` | List all interviews |
| POST | `/api/interviews` | Create an interview |
| PUT | `/api/interviews/:id` | Update an interview |
| DELETE | `/api/interviews/:id` | Delete an interview |
| GET | `/api/notes` | List all notes |
| POST | `/api/notes` | Create a note |
| PUT | `/api/notes/:id` | Update a note |
| DELETE | `/api/notes/:id` | Delete a note |
| GET | `/api/checklist` | List checklist items |
| PUT | `/api/checklist/:id` | Toggle a checklist item |

## Data Storage

All data is persisted in `data/` as JSON files:
- `data/interviews.json`
- `data/notes.json`
- `data/checklist.json`
