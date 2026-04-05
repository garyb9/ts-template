export function readTelegramEnv(): { token: string; channelId: string } | null {
  const token = process.env.TELEGRAM_BOT_TOKEN?.trim() ?? '';
  const channelId = process.env.TELEGRAM_CHANNEL_ID?.trim() ?? '';
  if (!token || !channelId) return null;
  return { token, channelId };
}

export const STARTUP_CHANNEL_MESSAGE = '<b>Hello!</b> ts-template bot is online.';

const ACK_PREVIEW_MAX = 50;

function escapeHtml(s: string): string {
  return s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}

export function previewForAck(text: string): string {
  const chars = [...text];
  const slice = chars.slice(0, ACK_PREVIEW_MAX).join('');
  const truncated = chars.length > ACK_PREVIEW_MAX;
  return escapeHtml(slice) + (truncated ? '…' : '');
}
