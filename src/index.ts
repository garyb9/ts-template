import 'dotenv/config';
import logger from './logger';
import { initTelegramFromEnv } from './telegram';

logger.info('ts-template running');

const telegram = initTelegramFromEnv();
if (telegram) {
  telegram.start();
} else {
  logger.info('Telegram disabled — set TELEGRAM_BOT_TOKEN and TELEGRAM_CHANNEL_ID to enable');
}
