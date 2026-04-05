import { TelegramBot } from './bot';
import { readTelegramEnv } from './utils';

let instance: TelegramBot | null = null;

/** Creates the bot once from env; returns null if Telegram is not configured. */
export function initTelegramFromEnv(): TelegramBot | null {
  if (instance) return instance;
  const env = readTelegramEnv();
  if (!env) return null;
  instance = new TelegramBot(env.token, env.channelId);
  return instance;
}

/** Shared instance after {@link initTelegramFromEnv}; use for {@link TelegramBot.publish} from jobs or routes. */
export function getTelegram(): TelegramBot | null {
  return instance;
}
