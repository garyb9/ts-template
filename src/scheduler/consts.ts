import { secondsToMilliseconds } from 'date-fns';

export const DEFAULT_HEARTBEAT_CRON = '*/10 * * * *';

/** Interval for logging the next heartbeat time (ms). */
export const HEARTBEAT_COUNTDOWN_MS = secondsToMilliseconds(30);
