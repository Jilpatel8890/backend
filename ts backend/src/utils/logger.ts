import pino from "pino";

const isProduction = process.env.NODE_ENV === "production";

const targets = [
  {
    target: "pino-roll",
    options: {
      file: "./logs/app.log",
      frequency: "daily",
      dateFormat: "yyyy-MM-dd",
      mkdir: true,
      extension: ".log",
    },
  },
  {
    target: "pino-roll",
    level: "error",
    options: {
      file: "./logs/error.log",
      frequency: "daily",
      dateFormat: "yyyy-MM-dd",
      mkdir: true,
      extension: ".log",
    },
  },
];

if (!isProduction) {
  targets.unshift({
    target: "pino-pretty",
    options: {
      colorize: true,
      translateTime: "SYS:standard",
      ignore: "pid,hostname",
    } as any,
  } as any);
}

const transport = pino.transport({ targets });

const logger = pino(
  {
    level: process.env.LOG_LEVEL || "info",
    timestamp: pino.stdTimeFunctions.isoTime,
  },
  transport
);

export const authLogger = logger.child({
  module: "auth",
});

export const auditLogger = logger.child({
  module: "audit",
});

export const requestLogger = logger.child({
  module: "request",
});

export const databaseLogger = logger.child({
  module: "database",
});

export const profileLogger = logger.child({
  module: "profile",
});

export default logger;
