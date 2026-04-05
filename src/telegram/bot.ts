import { Telegraf } from 'telegraf';
import logger from '../logger';
import { logTelegramIncoming, logTelegramOutgoing, previewForAck } from './utils';

const log = logger.child({ module: 'telegram' });

export class TelegramBot {
  private readonly bot: Telegraf;
  private started = false;

  constructor(
    private readonly token: string,
    private readonly channelId: string
  ) {
    this.bot = new Telegraf(this.token);
  }

  async publish(messages: string[]): Promise<void> {
    for (const text of messages) {
      try {
        const sent = await this.bot.telegram.sendMessage(this.channelId, text, {
          parse_mode: 'HTML',
        });
        logTelegramOutgoing('sendMessage', this.channelId, sent.message_id);
      } catch (err) {
        log.error('sendMessage failed', err);
      }
    }
  }

  start(): void {
    if (this.started) return;
    this.started = true;

    this.bot.use(async (ctx, next) => {
      logTelegramIncoming(ctx);
      await next();
    });

    this.bot.command('start', async (ctx) => {
      const sent = await ctx.reply('Bot is running. Use <code>/ping</code> to test.', {
        parse_mode: 'HTML',
      });
      logTelegramOutgoing('reply', sent.chat.id, sent.message_id);
    });

    this.bot.command('ping', async (ctx) => {
      const sent = await ctx.reply('pong', { parse_mode: 'HTML' });
      logTelegramOutgoing('reply', sent.chat.id, sent.message_id);
    });

    this.bot.on('text', async (ctx) => {
      const raw = ctx.message.text ?? '';
      if (raw.startsWith('/')) return;
      const preview = previewForAck(raw);
      const sent = await ctx.reply(`got your message: ${preview}`, {
        parse_mode: 'HTML',
      });
      logTelegramOutgoing('reply', sent.chat.id, sent.message_id);
    });

    void this.bot.launch().catch((err) => {
      log.error('Telegram bot launch failed', err);
    });

    const onSignal = (signal: 'SIGINT' | 'SIGTERM') => {
      void this.bot.stop(signal);
    };
    process.once('SIGINT', () => onSignal('SIGINT'));
    process.once('SIGTERM', () => onSignal('SIGTERM'));
  }
}
