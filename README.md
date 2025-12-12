# Honoris — README

Short instructions to set up both backend and frontend.

Prerequisites

- Node.js (>=16) and npm (or pnpm/yarn)
- Git
- bash/zsh terminal

Clone

```sh
git remote add origin git@github.com:dessHub/honoris.git
cd honoris
```

Backend (server)

1. Enter backend folder and install:

```sh
cd backend
npm install
```

2. Environment

- The backend reads PORT from the environment (default 4000).
- Example (optional) run using env:

```sh
PORT=4000 npm run dev
# or for production
PORT=4000 npm start
```

3. Start server:

```sh
npm run dev    # uses nodemon if configured
```

- API base: http://localhost:4000/api
- Data files: backend/data/\*.json

Frontend (client)

1. Enter frontend folder and install:

```sh
cd frontend
npm install
```

2. Environment

- The frontend uses Vite env vars (prefixed with VITE\_). Create or edit frontend/.env:

```env
VITE_API_BASE=http://localhost:4000/api
VITE_FILE_SERVER=http://localhost:4000
```

- Or export in your shell:

```sh
export VITE_API_BASE=http://localhost:4000/api
export VITE_FILE_SERVER=http://localhost:4000
```

3. Start dev server:

```sh
npm run dev
```

- Vite dev server default: http://localhost:5173

Build for production

- Frontend:

```sh
cd frontend
npm run build
```

Order to run

1. Start backend (so API and static files are available).
2. Start frontend.

Troubleshooting

- If frontend cannot reach API, verify VITE_API_BASE matches backend host/port.
- Check backend PORT env if a different port is used.

Quick references

- Backend entry: backend/index.js
- Frontend entry: frontend/src/main.jsx
- Frontend env: frontend/.env
