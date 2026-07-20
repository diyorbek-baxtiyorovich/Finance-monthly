import { startApplication } from "./app.js";
import { logger } from "./utils/logger.js";

startApplication().catch((error: unknown) => {
  logger.error("application.start.failed", error);
  process.exit(1);
});
