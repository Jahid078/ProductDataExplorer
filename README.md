# Product Data Explorer — Scaffold (submission-ready starter)

This repository is a **scaffold** for the *Product Data Explorer* full-stack assignment (World of Books).  
It contains a minimal, production-minded starter codebase you can extend before submission.

**What's included**
- `backend/` — NestJS-style app (Node + TypeScript) with TypeORM entities, controllers, services, and a **Crawlee + Playwright** scrape-stub.
- `frontend/` — Next.js (App Router ready) + TypeScript + Tailwind CSS minimal UI with pages: Landing, Category, Product.
- `docker-compose.yml`, `.env.example`, `seed.sql`
- `README_DEV.md` — how to run locally & deploy.

> This scaffold provides working endpoints that return seeded data. The scraping worker is included as a stub — run it to integrate Crawlee/Playwright and enable on-demand scrapes.

## Deliverables you must produce before submission
1. Add your Git history (init git, commit).  
2. Deploy frontend (Vercel/Netlify) and backend (Render/Heroku/Railway).  
3. Populate `SEED` data or enable scraping against `https://www.worldofbooks.com/` (respect robots.txt and rate limits).  
4. Update README with final deployed URLs and architecture decisions.

Good luck — customize, harden, and add tests/CI before submission.

