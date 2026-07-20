import { registerBotHandlers } from "./bot/register-bot-handlers.js";
import { authMiddleware } from "./bot/middlewares/auth.middleware.js";
import { requestLoggerMiddleware } from "./bot/middlewares/request-logger.middleware.js";
import { userMiddleware } from "./bot/middlewares/user.middleware.js";
import { sessionMiddleware } from "./bot/sessions/session.middleware.js";
import { bot } from "./config/bot.config.js";
import { prisma } from "./database/prisma.js";
import { logger } from "./utils/logger.js";

export const startApplication = async (): Promise<void> => {
  await prisma.$connect();

  logger.info("database.connected", { provider: "sqlite" });

  bot.use(requestLoggerMiddleware);
  bot.use(authMiddleware);
  bot.use(userMiddleware);
  bot.use(sessionMiddleware);

  registerBotHandlers(bot);

  bot.catch((error) => {
    logger.error("bot.handler.failed", error.error, {
      updateId: error.ctx.update.update_id,
      userId: error.ctx.from?.id,
    });
  });

  const shutdown = async (signal: string): Promise<void> => {
    logger.info("application.stopping", { signal });
    await bot.stop();
    await prisma.$disconnect();
  };

  process.once("SIGINT", () => {
    void shutdown("SIGINT");
  });

  process.once("SIGTERM", () => {
    void shutdown("SIGTERM");
  });

  await bot.api.setMyShortDescription(
    "Kirim, xarajat, qarz va balansni boshqaruvchi shaxsiy moliyaviy yordamchi.",
  );

  await bot.api.setMyDescription(
    `💼 Shaxsiy moliyangizni bir joyda boshqaring.\n\n` +
      `💰 Kirimlarni saqlang\n` +
      `💸 Xarajatlarni nazorat qiling\n` +
      `🤝 Qarzlarni boshqaring\n` +
      `📊 Hisobot va balansni kuzating\n\n` +
      `Boshlash uchun START tugmasini bosing.`,
  );

  await bot.api.setMyCommands([
    {
      command: "start",
      description: "Asosiy menyuni ochish",
    },
    {
      command: "profile",
      description: "Shaxsiy profilim",
    },
    {
      command: "help",
      description: "Yordam olish",
    },
    {
      command: "cancel",
      description: "Joriy amalni bekor qilish",
    },
  ]);

  await bot.start({
    onStart: (botInfo) => {
      logger.info("application.started", {
        botId: botInfo.id,
        username: botInfo.username,
        access: "public-private-chat",
      });
    },
  });
};
