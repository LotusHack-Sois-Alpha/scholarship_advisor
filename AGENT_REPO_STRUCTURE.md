# Repo Structure & Rules

Monorepo using `pnpm` workspaces.

- `apps/web`: Next.js 14+ (App Router) frontend.
- `apps/api`: Node.js Express & Drizzle ORM backend.
- Infra: PostgreSQL via `docker-compose up -d postgres`.

## 1. Backend (`apps/api`)

- `src/routes/`: Express endpoints. **Rule:** Add new `feature.ts` here, register in `src/app.ts`.
- `src/db/schema.ts`: Database definitions. **Rule:** Add all new tables/columns here.
- `src/services/openai/`: OpenAI integration services.
  - `client.ts`: Shared OpenAI client initialization.
  - **Rule:** Reuse the exported client from `src/services/openai/client.ts`; do not create duplicate clients in routes/controllers.
  - **Rule:** Requires `OPENAI_API_KEY` in environment configuration.
- Migrations/Seeding: Use `pnpm db:migrate` or `tsx scripts/seed.ts`.

## 2. Frontend (`apps/web`)

- `src/app/`: Next.js pages/layouts. **Rule:** Use Server Components. Refer to `AGENT_PAGE_INSTRUCTIONS.md`.
- `src/app/api/apiRequest.ts`: **MANDATORY** utility for all frontend-to-backend API calls.
- `src/components/`: Shared React components (UI, layouts, forms).
- `src/lib/`: Configs & utilities (e.g., auth, Tailwind `cn`).

## 3. New Feature Checklist

1. **DB**: Append schema in `apps/api/src/db/schema.ts`.
2. **Backend**: Add route in `apps/api/src/routes/`, mount in `app.ts`.
3. **AI (if used)**: Implement logic under `apps/api/src/services/openai/` and consume shared `openai` client.
4. **Frontend UI**: Build components in `apps/web/src/components/` or `src/app/`.
5. **Integration**: Fetch data using `apiRequest` within Server Components (`page.tsx`).
