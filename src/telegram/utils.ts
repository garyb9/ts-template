import logger from '../logger';
import { TELEGRAM_ACK_PREVIEW_MAX } from './consts';
import type { TelegramIncomingLogContext, TelegramOutgoingKind } from './types';

const telegramLog = logger.child({ module: 'telegram' });

export function logTelegramIncoming(ctx: TelegramIncomingLogContext): void {
  const msg = ctx.message;
  const text =
    msg && 'text' in msg && msg.text != null
      ? msg.text.length > 120
        ? `${msg.text.slice(0, 120)}…`
        : msg.text
      : undefined;
  telegramLog.info('telegram in', {
    updateType: ctx.updateType,
    userId: ctx.from?.id,
    username: ctx.from?.username,
    chatId: ctx.chat?.id,
    chatType: ctx.chat?.type,
    messageId: msg?.message_id,
    text,
  });
}

export function logTelegramOutgoing(
  kind: TelegramOutgoingKind,
  chatId: string | number,
  messageId: number | undefined
): void {
  telegramLog.info('telegram out', { kind, chatId, messageId });
}

export function readTelegramEnv(): { token: string; channelId: string } | null {
  const token = process.env.TELEGRAM_BOT_TOKEN?.trim() ?? '';
  const channelId = process.env.TELEGRAM_CHANNEL_ID?.trim() ?? '';
  if (!token || !channelId) return null;
  return { token, channelId };
}

function escapeHtml(s: string): string {
  return s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}

export function previewForAck(text: string): string {
  const chars = [...text];
  const slice = chars.slice(0, TELEGRAM_ACK_PREVIEW_MAX).join('');
  const truncated = chars.length > TELEGRAM_ACK_PREVIEW_MAX;
  return escapeHtml(slice) + (truncated ? '…' : '');
}
