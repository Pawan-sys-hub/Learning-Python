# Decisions

Small choices made while building, so future me knows _why_.

## Build-phase 1 (Setup)

1. **Project lives in `aiengineer/`**, not a new `ai-engineering-academy/` folder. The folder was
   already created and empty, so the app was scaffolded straight into it.
2. **Next.js 15.5** with webpack (`--no-turbopack`) for the most predictable builds.
3. **shadcn/ui "radix-nova" preset.** Its `cn()` helper now comes from the small `cn` package
   (made by the shadcn team) instead of `clsx` + `tailwind-merge`. Same job, one package.
4. **`next-themes`** for the dark/light toggle. It is the theme library shadcn/ui recommends and
   stops the "white flash" before React loads. Dark is the default; there is no "system" option,
   because the brief says dark-first.
5. **Prisma 6 (not 7).** Prisma 7 changes the config style and needs extra "driver adapter"
   packages for MySQL. Prisma 6 is stable, simpler, and works directly with the Auth.js adapter.
6. **`tsx`** (dev only) runs TypeScript scripts such as `scripts/db-check.ts` and later
   `prisma/seed.ts`. `.env` is read with Node's built-in `process.loadEnvFile`, so no `dotenv`.
7. **Prettier plugins:** `prettier-plugin-tailwindcss` (sorts class names) and
   `eslint-config-prettier` (stops ESLint and Prettier fighting). `components/ui` is not
   reformatted, so shadcn updates stay easy to compare.
8. **Static course outline (`lib/course-outline.ts`).** Until the database and seed script exist
   (build-phase 3), the sidebar, roadmap and landing page read from this file. Sidebar module links
   go to the matching card on `/roadmap`.
9. **No dead links.** The sidebar and Ctrl+K palette only list pages that exist. Each later phase
   adds its own pages to `lib/navigation.ts`. The streak counter and avatar menu need a logged-in
   user, so they arrive with auth in build-phase 2.
10. **Uploaded videos/audio are git-ignored** (`public/media/videos`, `public/media/audio`), because
    big media files do not belong in Git.
