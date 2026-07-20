type LogLevel = "INFO" | "WARN" | "ERROR";

type LogData = Record<string, unknown>;

const writeLog = (level: LogLevel, event: string, data: LogData = {}): void => {
  const entry = {
    timestamp: new Date().toISOString(),
    level,
    event,
    ...data,
  };

  const output = JSON.stringify(entry);

  if (level === "ERROR") {
    console.error(output);
    return;
  }

  if (level === "WARN") {
    console.warn(output);
    return;
  }

  console.log(output);
};

export const logger = {
  info: (event: string, data?: LogData): void => writeLog("INFO", event, data),
  warn: (event: string, data?: LogData): void => writeLog("WARN", event, data),
  error: (event: string, error: unknown, data: LogData = {}): void => {
    const errorData =
      error instanceof Error
        ? { errorName: error.name, errorMessage: error.message }
        : { errorMessage: String(error) };

    writeLog("ERROR", event, { ...data, ...errorData });
  },
};
