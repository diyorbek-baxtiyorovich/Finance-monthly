import { SESSION_STEPS } from "../sessions/session.types.js";
import { BUTTONS } from "../../constants/buttons.js";
import { MESSAGES } from "../../constants/messages.js";
import type { FinanceBot } from "../../types/bot-context.js";

export const registerIncomeHandler = (bot: FinanceBot): void => {
  bot.hears(BUTTONS.INCOME, async (ctx) => {
    ctx.session.step = SESSION_STEPS.WAITING_INCOME;

    await ctx.reply(MESSAGES.INCOME_REQUEST);
  });
};
