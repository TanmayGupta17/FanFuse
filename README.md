# FanFuse

FanFuse is a lightweight sports matchmaking hub with authentication, match browsing, and favorites. The stack is React (frontend) and Express + Postgres (backend).

## Features
- User registration and login
- Browse matches with search and filtering
- Mark and view favorite games
- API backed by PostgreSQL

## Project Structure
- `Backend/` – Express API server
- `frontend/` – React client

## Backend Setup
1. Install dependencies:
   ```bash
   cd Backend
   npm install
   ```
2. Configure environment:
   - Copy `.env.example` to `.env`
   - Fill in values (e.g., `DATABASE_URL`, `CORS_ORIGINS`, `PORT`, `NODE_ENV`)
3. Run locally:
   ```bash
   npm run dev
   ```
4. Production start:
   ```bash
   npm start
   ```

## Frontend Setup
1. Install dependencies:
   ```bash
   cd frontend
   npm install
   ```
2. Run locally (Vite):
   ```bash
   npm run dev
   ```

## Deployment Notes
- Set `NODE_ENV=production` and provide a `DATABASE_URL` in the backend environment.
- Update `CORS_ORIGINS` with the deployed frontend URL(s), comma-separated.
- Ensure the process manager (e.g., PM2, systemd) restarts the server on failure.

## Git
- `.gitignore` excludes environment files and build artifacts for both frontend and backend.
