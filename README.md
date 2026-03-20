# 🎓 Hunter — Scholarship Advisor Platform

An intelligent scholarship matching platform that guides students through a personalized profile development roadmap using a Scrum-board-style interface.

## Tech Stack

| Layer | Technology |
|---|---|
| Frontend | Next.js 14 (App Router) · TypeScript · TailwindCSS · Shadcn/ui |
| Backend | Node.js · Express · TypeScript · Drizzle ORM |
| Database | PostgreSQL 16 |
| Auth | NextAuth.js v5 |
| Infra | Docker Compose · pnpm workspaces |

## Project Structure

```
hunter/
├── apps/
│   ├── web/          # Next.js frontend
│   └── api/          # Express REST API & Drizzle ORM
├── docker-compose.yml
├── .env.example
└── pnpm-workspace.yaml
```

## Getting Started

### Prerequisites
- [Node.js](https://nodejs.org) (LTS recommended)
- [pnpm](https://pnpm.io) — `npm install -g pnpm`
- [Docker Desktop](https://www.docker.com/products/docker-desktop/)

### Setup

```bash
# 1. Clone
git clone https://github.com/your-org/hunter.git && cd hunter

# 2. Install dependencies
pnpm install

# 3. Configure environment
cp .env.example .env
# → Edit .env with your values

# 4. Start the database
docker-compose up -d postgres

# 5. Run database migrations and seed
pnpm db:generate
pnpm db:migrate
pnpm --filter @hunter/api exec tsx scripts/seed.ts

# 6. Start both apps
pnpm dev
```

### Individual Apps

```bash
# Web (http://localhost:3000)
cd apps/web && pnpm dev

# API (http://localhost:4000)
cd apps/api && pnpm dev

# Drizzle Studio (DB GUI)
pnpm db:studio
```

## Database Migrations & Seeding

Database schema is maintained by Drizzle ORM.

- **Schema & Migrations**: Maintained in `apps/api/src/db/schema.ts` and generated via `pnpm db:generate` and run via `pnpm db:migrate`.
- **Seeding**: Any dummy data/seeding is done by scripts. Run `pnpm --filter @hunter/api exec tsx scripts/seed.ts` to populate the database with initial data.

## License

MIT