import pino from "pino";

const logger = pino({
  /**
   * Used direct (process.env) to prevent 'circular dependency' with (env.ts)
   */
  level: process.env.NODE_ENV === "development" ? "debug" : "info",
  transport:
    process.env.NODE_ENV === "development"
      ? {
          target: "pino-pretty",
          options: {
            colorize: true,
            translateTime: "SYS:standard",
            ignore: "pid,hostname",
            singleLine: true,
          },
        }
      : undefined,
  timestamp: () => `,"time":"${new Date().toISOString()}"`,
});

export default logger;
