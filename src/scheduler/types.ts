/** Injected async work for each heartbeat tick. */
export type OnHeartbeat = () => Promise<void>;

/** Five-field cron expression understood by node-cron. */
export type HeartbeatCronExpression = string;
