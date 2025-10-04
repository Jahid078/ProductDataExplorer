# Development & Run Instructions

## Prereqs
- Node.js 18+
- pnpm or npm/yarn
- Docker & Docker Compose (optional but recommended)
- PostgreSQL (if not using Docker)

## Local (using Docker Compose)
1. Copy `.env.example` to `.env` and adjust variables.
2. `docker-compose up --build`
   - This will start `db`, `backend` and `frontend` services.
3. Visit `http://localhost:3000` for frontend, `http://localhost:4000/api` for backend.

## Without Docker (local)
- Backend:
  - `cd backend`
  - `pnpm install` (or `npm install`)
  - Create `.env` from `.env.example`
  - `pnpm run start:dev`
- Frontend:
  - `cd frontend`
  - `pnpm install`
  - `pnpm run dev`

## Seed
- `seed.sql` has sample inserts for navigation, categories, and products.
- Backend will auto-run an `orm:sync` on dev; otherwise run migrations.

