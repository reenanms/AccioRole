# AGENTS.md

Guidance for AI agents working in this repository. See [README.md](README.md) for the full product description and roadmap.

## What this project is

AccioRole keeps a person's career history in one master profile and generates a tailored, ATS-friendly resume (PDF) for each job they apply to.

**Current state:** only a static "under construction" page exists. The features in the README are planned, not implemented. Do not assume that a database, API, authentication, or AI integration exists; check the code first.

## Stack

- Next.js 16 (App Router, Turbopack), React 19, TypeScript in `strict` mode
- npm (`package-lock.json`); do not use yarn or pnpm
- Node.js 20.9 or later

Database, backend, AI provider, PDF library, styling, and hosting are **undecided** (`TBD` in the README). Ask the user before choosing one, and update the README's Tech Stack table once it is decided.

Next.js 16 may differ from what you remember. Check the docs for the installed version in `node_modules/next/dist/docs/` before using its APIs.

## Commands

| Task             | Command                               |
| ---------------- | ------------------------------------- |
| Install          | `npm install`                         |
| Dev server       | `npm run dev` (http://localhost:3000) |
| Lint             | `npm run lint`                        |
| Lint and fix     | `npm run lint:fix`                    |
| Format           | `npm run format`                      |
| Check formatting | `npm run format:check`                |
| Type check       | `npx tsc --noEmit`                    |
| Test             | `npm test`                            |
| Production build | `npm run build`                       |
| Serve the build  | `npm start`                           |

ESLint uses `eslint-config-next` (Core Web Vitals and TypeScript rules) in `eslint.config.mjs`. Keep `eslint-config-next` on the same version as `next`. Prettier formats the code with its default options; `eslint-config-prettier` turns off ESLint rules that conflict with it. `.prettierignore` skips the third-party skills in `.agents/`. A Husky pre-commit hook (`.husky/pre-commit`) runs lint-staged (`.lintstagedrc.json`) on staged files: `eslint --fix` and then `prettier --write` on JavaScript and TypeScript files, and `prettier --write` on the rest. The commit fails if ESLint reports an error or a warning, or if Prettier cannot parse a file. `npm install` sets up the hook through the `prepare` script (`.husky/install.mjs`), which skips it when `NODE_ENV=production` or `CI=true`. On every pull request, the GitHub Actions workflow `.github/workflows/ci.yml` runs two jobs in parallel: `npm run lint` and `npm run format:check`, and `npm test`. `npm test` builds the app, starts `next start` on a free port (`tests/setup/server.ts`, a Vitest global setup), runs the tests in `tests/` against it over HTTP, and stops the server when the tests end, even if they fail. Before finishing a code change, run `npm run format`, `npm run lint`, and `npm test`, which also builds and type checks.

## Layout

- `app/layout.tsx`: root layout and site metadata
- `app/page.tsx`: home page (`/`)
- `tests/`: Vitest tests that run against the built app; `vitest.config.mts` configures them

No import alias (such as `@/`) is configured; use relative imports.

Do not edit or commit generated files: `.next/`, `next-env.d.ts`, `node_modules/`.

## Product rules

These come from the README and apply to any feature you build:

- **Never invent experience.** Tailoring may select and reword what is in the user's profile, but must not add employers, titles, dates, skills, or results that are not there.
- **The master profile is the source of truth.** Resumes derive from it, and external services such as LinkedIn follow it.
- **Achievements are atomic bullet points** tagged with keywords, so each can be selected and reused independently.
- **Each generated resume is saved** and linked to the job it was created for.
- **PDFs must be parseable by ATS software.**

## Conventions

- Write UI text, code, and documentation in English.
- Career data is personal: never commit real user data or log it. Keep secrets in `.env` or `.env*.local`, which are git-ignored.
- Update this file when commands, structure, or stack decisions change.
