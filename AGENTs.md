# Agent coding guidelines (ts-template)

Conventions for AI assistants and humans working in this repository.

## Scope and discipline

- Change only what the task requires. Avoid drive-by refactors, unrelated files, and scope creep.
- Read neighboring code first; match naming, imports, types, error handling, and logging style.
- Prefer small, focused diffs. Every line in a PR should justify itself.
- Do not delete unrelated comments or behavior. Do not add noisy comments, obvious docstrings, or extra markdown docs unless asked.

## TypeScript

- **Strict mode** is on (`strict: true`). Prefer explicit types at module boundaries; avoid `any`.
- **Target:** ES2022; **module:** CommonJS; **output:** `dist/` from `src/`.
- Use `import type` for type-only imports when it clarifies intent.
- Unused parameters: prefix with `_` if required by a signature (ESLint allows `argsIgnorePattern: '^_'`).
- `explicit-module-boundary-types` is off; still keep public APIs readable.

## Formatting (Prettier)

- **Semicolons:** yes
- **Quotes:** single
- **Print width:** 100
- **Indent:** 2 spaces
- **Trailing commas:** ES5 where valid
- **Arrow parens:** always

Run `yarn format` (or `yarn prep` / `yarn ci`) so edits stay consistent.

## Lint (ESLint 9 flat config)

- Scoped to `src/**/*.{ts,js}` with TypeScript recommended + `@eslint/js` recommended.
- Fix what you can with `yarn lint:fix`; resolve remaining warnings before merge.
- Ignored paths: `dist/`, `node_modules/`, `coverage/`.

## Project layout patterns

- **`src/index.ts`** — bootstrap (env, services, signal wiring). Keep side effects obvious.
- **Feature folders** (e.g. `telegram/`, `scheduler/`) — prefer:
  - **`types.ts`** — shared types / aliases
  - **`consts.ts`** — constants
  - **`utils.ts`** — pure helpers, env resolution, small logging helpers
  - **Main module file** — class or primary API (e.g. `bot.ts`, `heartbeat.ts`)
  - **`index.ts`** — thin barrel re-exports when useful
- **`src/logger.ts`** — Winston console logger; use `logger.child({ module: '…' })` per area.
- **Tests:** `src/__tests__/` or `*.test.ts` / `*.spec.ts` (excluded from `tsc` emit per `tsconfig`).

## Commands

```text
yarn dev       # ts-node-dev, reload on change
yarn build     # tsc
yarn typecheck # tsc --noEmit
yarn lint      # eslint src
yarn test      # vitest run
yarn prep      # build + lint:fix + format
yarn ci        # prep + test   (use before push)
```

## Dependencies and Node

- **Node** >= 22, **Yarn** >= 1.22 (see `package.json` `engines`).
- Add runtime deps only when needed; pin ranges consistently with existing entries.

## Logging and errors

- Use the shared logger, not ad-hoc `console`, unless the task is explicitly CLI-only.
- Log structured context as a second argument when useful (Winston metadata); avoid logging secrets or tokens.

## Security and env

- Secrets live in `.env` (not committed). Update `.env.example` with **commented** placeholders when adding vars.
- Never commit real tokens or channel IDs.

## Communication (when writing for maintainers)

- Prefer precise prose; avoid filler and engagement bait.
- When pointing at existing code in reviews or docs, use repository paths and line ranges so readers can jump in-editor.
