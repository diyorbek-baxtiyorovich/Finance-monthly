import type { FinanceBot } from "../../types/bot-context.js";

import { MESSAGES } from "../../constants/messages.js";
import { mainKeyboard } from "../keyboards/main.keyboard.js";

export const registerUnknownHandler = (bot: FinanceBot): void => {
  bot.on("message:text", async (ctx) => {
    await ctx.reply(MESSAGES.UNKNOWN, {
      reply_markup: mainKeyboard,
    });
  });
};
