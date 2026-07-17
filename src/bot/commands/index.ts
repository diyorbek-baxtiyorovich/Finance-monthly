import type { FinanceBot } from "../../types/bot-context.js";

import { registerCancelCommand } from "./cancel.command.js";
import { registerHelpCommand } from "./help.command.js";
import { registerMyIdCommand } from "./my-id.command.js";
import { registerStartCommand } from "./start.command.js";

export const registerCommands = (bot: FinanceBot): void => {
  registerStartCommand(bot);
  registerHelpCommand(bot);
  registerCancelCommand(bot);
  registerMyIdCommand(bot);
};
