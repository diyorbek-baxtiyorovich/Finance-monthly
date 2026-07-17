import type { FinanceBot } from "../types/bot-context.js";

import { registerCommands } from "./commands/index.js";
import { registerHandlers } from "./handlers/index.js";

export const registerBotHandlers = (bot: FinanceBot): void => {
  registerCommands(bot);
  registerHandlers(bot);
};
