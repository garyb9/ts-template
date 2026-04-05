import { DEFAULT_HEARTBEAT_CRON } from './consts';
import type { HeartbeatCronExpression } from './types';

export function resolveHeartbeatCron(): HeartbeatCronExpression {
  const raw = process.env.HEARTBEAT_CRON?.trim();
  return raw && raw.length > 0 ? raw : DEFAULT_HEARTBEAT_CRON;
}

export function envHeartbeatRunOnStart(): boolean {
  const v = process.env.HEARTBEAT_RUN_ON_START?.trim().toLowerCase() ?? '';
  return v === '1' || v === 'true' || v === 'yes';
}

export function formatCountdown(ms: number): string {
  const clamped = ms < 0 ? 0 : ms;
  const s = Math.floor(clamped / 1000);
  const h = Math.floor(s / 3600);
  const m = Math.floor((s % 3600) / 60);
  const sec = s % 60;
  if (h > 0) return `${h}h ${m}m ${sec}s`;
  if (m > 0) return `${m}m ${sec}s`;
  return `${sec}s`;
}
