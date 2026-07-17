import type { MiddlewareFn } from "grammy";

import { upsertTelegramUser } from "../../modules/user/user.repository.js";
import type { BotContext } from "../../types/bot-context.js";

export const userMiddleware: MiddlewareFn<BotContext> = async (ctx, next) => {
  if (!ctx.from) {
    return;
  }

  await upsertTelegramUser({
    telegramId: ctx.from.id,
    firstName: ctx.from.first_name,
    username: ctx.from.username,
  });

  await next();
};
