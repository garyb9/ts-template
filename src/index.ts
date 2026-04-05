import 'dotenv/config';
import logger from './logger';
import { envHeartbeatRunOnStart, Heartbeat, resolveHeartbeatCron } from './scheduler';
import { initTelegramFromEnv } from './telegram';

const hbLog = logger.child({ module: 'heartbeat' });

async function main(): Promise<void> {
  logger.info('ts-template running');

  const telegram = initTelegramFromEnv();
  if (telegram) {
    telegram.start();
  } else {
    logger.info('Telegram disabled — set TELEGRAM_BOT_TOKEN and TELEGRAM_CHANNEL_ID to enable');
  }

  const heartbeat = new Heartbeat(resolveHeartbeatCron(), async () => {
    hbLog.info('heartbeat');
  });

  if (envHeartbeatRunOnStart()) {
    await heartbeat.runHeartbeat();
  }

  heartbeat.start();

  process.once('SIGINT', () => heartbeat.stop());
  process.once('SIGTERM', () => heartbeat.stop());
}

void main().catch((err) => {
  logger.error('Fatal startup error', err);
  process.exitCode = 1;
});
