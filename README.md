# ts-template

## Getting Started

```bash
git clone <repo-url> my-project
cd my-project
cp .env.example .env
yarn install
yarn dev
```

## Project Structure

```text
ts-template/
├── src/                  # TypeScript source files
│   ├── index.ts          # Entry point
│   └── __tests__/        # Test files
├── data/                 # Data files (JSON, CSV, etc.)
├── scripts/              # Standalone utility scripts
├── dist/                 # Compiled output (gitignored)
├── .env.example          # Environment variable template
├── eslint.config.mjs     # ESLint 9 flat config
├── .prettierrc           # Prettier config
└── tsconfig.json         # TypeScript config
```

### The Two-Gate Workflow

```text
yarn prep   →  build + lint:fix + format   ✓ passes = ready to test
yarn ci     →  prep + test                  ✓ passes = ready to deploy
```

Run `yarn prep` while developing to keep the codebase clean. Run `yarn ci` before pushing to confirm everything — including tests — is green.

## Environment Variables

Copy `.env.example` to `.env` and fill in your values:

```bash
cp .env.example .env
```

Variables are loaded automatically via `dotenv/config` in `src/index.ts`.

## Requirements

- Node >= 22.0.0
- Yarn >= 1.22.0
