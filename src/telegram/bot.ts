import { Telegraf } from 'telegraf';
import logger from '../logger';
import { previewForAck, STARTUP_CHANNEL_MESSAGE } from './utils';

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
        await this.bot.telegram.sendMessage(this.channelId, text, {
          parse_mode: 'HTML',
        });
      } catch (err) {
        log.error('sendMessage failed', err);
      }
    }
  }

  start(): void {
    if (this.started) return;
    this.started = true;

    this.bot.command('start', async (ctx) => {
      await ctx.reply('Bot is running. Use <code>/ping</code> to test.', {
        parse_mode: 'HTML',
      });
    });

    this.bot.command('ping', async (ctx) => {
      await ctx.reply('pong', { parse_mode: 'HTML' });
    });

    this.bot.on('text', async (ctx) => {
      const raw = ctx.message.text ?? '';
      if (raw.startsWith('/')) return;
      const preview = previewForAck(raw);
      await ctx.reply(`got your message: ${preview}`, { parse_mode: 'HTML' });
    });

    void this.bot
      .launch()
      .then(() => {
        void this.publish([STARTUP_CHANNEL_MESSAGE]);
      })
      .catch((err) => {
        log.error('Telegram bot launch failed', err);
      });

    const onSignal = (signal: 'SIGINT' | 'SIGTERM') => {
      void this.bot.stop(signal);
    };
    process.once('SIGINT', () => onSignal('SIGINT'));
    process.once('SIGTERM', () => onSignal('SIGTERM'));
  }
}
