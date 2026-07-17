import { SESSION_STEPS } from "../sessions/session.types.js";
import { mainKeyboard } from "../keyboards/main.keyboard.js";
import type { FinanceBot } from "../../types/bot-context.js";

export const registerCancelCommand = (bot: FinanceBot): void => {
  bot.command("cancel", async (ctx) => {
    const wasIdle = ctx.session.step === SESSION_STEPS.IDLE;

    ctx.session.step = SESSION_STEPS.IDLE;
    ctx.session.selectedDebtId = null;

    await ctx.reply(
      wasIdle
        ? `Hozir bekor qilinadigan amal mavjud emas.`
        : `❌ Joriy amal bekor qilindi.`,
      {
        reply_markup: mainKeyboard,
      },
    );
  });
};
