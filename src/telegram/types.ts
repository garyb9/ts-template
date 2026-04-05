import type { Message } from 'telegraf/types';

/** Subset of Telegram user fields used for logging. */
export type TelegramLogUser = {
  id: number;
  username?: string;
  first_name?: string;
};

/** Subset of Telegram chat fields used for logging. */
export type TelegramLogChat = {
  id: number;
  type: string;
};

/** Context passed to incoming Telegram traffic logging (middleware-shaped). */
export type TelegramIncomingLogContext = {
  updateType: string;
  from?: TelegramLogUser;
  chat?: TelegramLogChat;
  message?: Message;
};

export type TelegramOutgoingKind = 'sendMessage' | 'reply';
