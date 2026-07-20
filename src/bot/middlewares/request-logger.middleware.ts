import type { MiddlewareFn } from "grammy";

import type { BotContext } from "../../types/bot-context.js";
import { logger } from "../../utils/logger.js";

const getUpdateAction = (ctx: BotContext): string => {
  if (ctx.callbackQuery?.data) {
    return `callback:${ctx.callbackQuery.data}`;
  }

  const text = ctx.message?.text?.trim();

  if (text?.startsWith("/")) {
    return `command:${text.split(/\s+/)[0]}`;
  }

  if (text) {
    return "message:text";
  }

  return `update:${Object.keys(ctx.update).find((key) => key !== "update_id") ?? "unknown"}`;
};

export const requestLoggerMiddleware: MiddlewareFn<BotContext> = async (
  ctx,
  next,
) => {
  const startedAt = performance.now();
  const metadata = {
    updateId: ctx.update.update_id,
    userId: ctx.from?.id,
    chatId: ctx.chat?.id,
    action: getUpdateAction(ctx),
  };

  logger.info("telegram.request.started", metadata);

  try {
    await next();

    logger.info("telegram.request.completed", {
      ...metadata,
      durationMs: Math.round(performance.now() - startedAt),
    });
  } catch (error) {
    logger.error("telegram.request.failed", error, {
      ...metadata,
      durationMs: Math.round(performance.now() - startedAt),
    });

    throw error;
  }
};
