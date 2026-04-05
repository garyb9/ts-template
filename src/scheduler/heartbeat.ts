import { CronExpressionParser } from 'cron-parser';
import cron from 'node-cron';
import type { ScheduledTask } from 'node-cron';
import logger from '../logger';
import { HEARTBEAT_COUNTDOWN_MS } from './consts';
import type { HeartbeatCronExpression, OnHeartbeat } from './types';
import { formatCountdown } from './utils';

const log = logger.child({ module: 'heartbeat' });

export class Heartbeat {
  private task: ScheduledTask | null = null;
  private countdownInterval: ReturnType<typeof setInterval> | null = null;
  private started = false;

  constructor(
    private readonly cronExpression: HeartbeatCronExpression,
    private readonly onHeartbeat: OnHeartbeat
  ) {}

  async runHeartbeat(): Promise<void> {
    try {
      await this.onHeartbeat();
    } catch (err) {
      log.error('heartbeat handler failed', err);
    }
  }

  start(): void {
    if (this.started) return;
    this.started = true;

    if (!cron.validate(this.cronExpression)) {
      throw new Error(`Invalid HEARTBEAT_CRON: ${this.cronExpression}`);
    }

    this.task = cron.schedule(this.cronExpression, () => {
      void this.runHeartbeat();
    });

    this.logNextHeartbeat();
    this.countdownInterval = setInterval(() => {
      this.logNextHeartbeat();
    }, HEARTBEAT_COUNTDOWN_MS);

    log.info(`Heartbeat scheduled (${this.cronExpression})`);
  }

  stop(): void {
    if (this.countdownInterval !== null) {
      clearInterval(this.countdownInterval);
      this.countdownInterval = null;
    }
    if (this.task !== null) {
      this.task.stop();
      this.task = null;
    }
    const wasRunning = this.started;
    this.started = false;
    if (wasRunning) {
      log.info('Heartbeat stopped');
    }
  }

  private logNextHeartbeat(): void {
    try {
      const iterator = CronExpressionParser.parse(this.cronExpression, {
        currentDate: new Date(),
      });
      const next = iterator.next();
      const nextDate = next.toDate();
      const ms = nextDate.getTime() - Date.now();
      log.info(`Next heartbeat at ${nextDate.toISOString()} (in ${formatCountdown(ms)})`);
    } catch (err) {
      log.warn('Could not compute next heartbeat', err);
    }
  }
}
