import http from "http";
import { config } from "./config/env.js";
import app from "./app.js";
import logger from "./config/logger.js";

const PORT = config.PORT || 9000;

const server = http.createServer(app);

server.listen(PORT, () => {
  logger.info({ port: PORT, env: config.NODE_ENV }, "Server is running");
});

/**
 * Graceful shutdown
 */
const shutdown = (signal: string) => {
  logger.warn({ signal }, `Received ${signal}. Shutting down gracefully...`);

  server.close(() => {
    logger.info("HTTP Server closed");
    process.exit(0);
  });

  // ONLY FORCE SHUTDOWN IN Production
  if (config.NODE_ENV === "production") {
    setTimeout(() => {
      logger.error("Forced shutdown after timeout");
      process.exit(1);
    }, 1000);
  }
};

process.on("SIGTERM", () => shutdown("SIGTERM"));
process.on("SIGINT", () => shutdown("SIGINT"));

/**
 * Unhandled Errors
 */
process.on("unhandledRejection", (reason) => {
  logger.error({ reason }, "Unhandled Rejection");
  shutdown("unhandledRejection");
});

process.on("uncaughtException", (error) => {
  logger.error({ error }, "Uncaught Expection");
  shutdown("uncaughtException");
});
