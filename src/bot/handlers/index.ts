import type { FinanceBot } from "../../types/bot-context.js";

import { registerDebtHandler } from "./debt.handler.js";
import { registerExpenseHandler } from "./expense.handler.js";
import { registerIncomeHandler } from "./income.handler.js";
import { registerInputHandler } from "./input.handler.js";
import { registerReportHandler } from "./report.handler.js";
import { registerTransactionHandler } from "./transaction.handler.js";
import { registerUnknownHandler } from "./unknown.handler.js";
import { registerProfileHandler } from "./profile.handler.js";

export const registerHandlers = (bot: FinanceBot): void => {
  registerExpenseHandler(bot);
  registerIncomeHandler(bot);
  registerDebtHandler(bot);
  registerReportHandler(bot);
  registerTransactionHandler(bot);
  registerProfileHandler(bot);

  registerInputHandler(bot);
  registerUnknownHandler(bot);
};
