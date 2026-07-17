import { BUTTONS } from "../../constants/buttons.js";
import { MESSAGES } from "../../constants/messages.js";
import type { FinanceBot } from "../../types/bot-context.js";
import { SESSION_STEPS } from "../sessions/session.types.js";

export const registerExpenseHandler = (bot: FinanceBot): void => {
  bot.hears(BUTTONS.EXPENSE, async (ctx) => {
    ctx.session.step = SESSION_STEPS.WAITING_EXPENSE;

    await ctx.reply(MESSAGES.EXPENSE_REQUEST);
  });
};
