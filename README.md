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
│   ├── logger.ts         # Winston console logger
│   ├── telegram/         # Optional Telegraf 4.x bot (channel push + commands)
│   │   ├── bot.ts        # Telegraf, publish, launch, signal shutdown
│   │   └── index.ts      # initTelegramFromEnv / getTelegram re-exports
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

### Telegram (optional)

When both `TELEGRAM_BOT_TOKEN` and `TELEGRAM_CHANNEL_ID` are set (see `.env.example`), the app starts a [Telegraf](https://github.com/telegraf/telegraf) 4.x bot with **long polling** (no webhook). Outbound posts use `sendMessage` to the channel/chat ID with `parse_mode: 'HTML'`; after launch it posts one startup hello to that channel. Inbound commands are handled in [`src/telegram/bot.ts`](src/telegram/bot.ts) (`/start`, `/ping` as examples); plain text (not starting with `/`) gets a default reply: `got your message:` plus the first 50 Unicode code points (HTML-escaped), with `…` when truncated.

Operationally, the bot must be allowed to post in that channel or chat. Channel IDs are often numeric strings like `-100…`; some setups use `@channelusername`.

From your own modules (cron, jobs, HTTP handlers), call `getTelegram()?.publish(['<b>Hello</b>'])` after `initTelegramFromEnv()` has run at startup (see [`src/index.ts`](src/index.ts)). This mirrors a common “Finsnap-style” pattern: **push** sequential channel messages plus **read** via command handlers, with `SIGINT` / `SIGTERM` stopping the bot.

## Docker

```bash
docker compose up --build
docker compose up --build -d   # detached
docker compose down
docker compose logs -f         # follow logs

# Prune (reclaim disk space)
docker system prune -f              # stopped containers, unused networks, dangling images
docker system prune -a --volumes -f # full reset: all unused images, containers, volumes
```

The `app` service builds from `Dockerfile` (multi-stage, non-root user, `node:22-alpine`).

### Enable PostgreSQL

In `docker-compose.yml`, uncomment the `db` service block and the `postgres_data` volume.
Then uncomment `depends_on` in the `app` service.
Update `POSTGRES_URL` in your `.env`.

### Enable Ollama (local LLM)

In `docker-compose.yml`, uncomment the `ollama` service block and the `ollama_data` volume.
Set `OLLAMA_MODEL` in your `.env` (default: `llama3.2:3b`).
The model is pulled automatically on first startup via `ollama-entrypoint.sh`.

### Enable NVIDIA GPU for Ollama

Uncomment the `deploy.resources` block inside the `ollama` service.

---

## Requirements

- Node >= 22.0.0
- Yarn >= 1.22.0
