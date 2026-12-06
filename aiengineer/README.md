# AI Engineering Academy

A personal learning website for a 12-month AI Engineering course: lessons, videos, audio,
runnable Python, quizzes, spaced repetition and projects. Progress is saved in MySQL.

> Full setup guide (Windows + Linux) comes in build-phase 12. Quick start for now:

```bash
cp .env.example .env        # then put your real MySQL user/password in .env
npm install
npm run db:check            # checks the MySQL connection
npm run dev                 # http://localhost:3000
```

## Scripts

| Script              | What it does                                    |
| ------------------- | ----------------------------------------------- |
| `npm run dev`       | Start the dev server                            |
| `npm run build`     | Production build                                |
| `npm run lint`      | ESLint                                          |
| `npm run typecheck` | TypeScript check, no output files               |
| `npm run format`    | Format all files with Prettier                  |
| `npm run db:check`  | Test the MySQL connection with a friendly error |

See `DECISIONS.md` for why things are built the way they are.
