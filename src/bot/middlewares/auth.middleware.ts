import type { MiddlewareFn } from "grammy";

import type { BotContext } from "../../types/bot-context.js";

export const authMiddleware: MiddlewareFn<BotContext> = async (ctx, next) => {
  if (!ctx.from) {
    return;
  }

  if (ctx.from.is_bot) {
    return;
  }

  if (ctx.chat?.type !== "private") {
    await ctx.reply(
      `🔒 Bu bot faqat shaxsiy chatda ishlaydi.\n\n` +
        `Bot profiliga kirib, unga shaxsiy xabar yuboring.`,
    );

    return;
  }

  // Endi barcha oddiy foydalanuvchilarga ruxsat
  await next();
};
