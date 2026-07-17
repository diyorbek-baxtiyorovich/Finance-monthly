import { registerBotHandlers } from "./bot/register-bot-handlers.js";
import { authMiddleware } from "./bot/middlewares/auth.middleware.js";
import { userMiddleware } from "./bot/middlewares/user.middleware.js";
import { sessionMiddleware } from "./bot/sessions/session.middleware.js";
import { bot } from "./config/bot.config.js";
import { prisma } from "./database/prisma.js";

export const startApplication = async (): Promise<void> => {
  await prisma.$connect();

  console.log("SQLite bazasiga ulanish muvaffaqiyatli");

  bot.use(authMiddleware);
  bot.use(userMiddleware);
  bot.use(sessionMiddleware);

  registerBotHandlers(bot);

  bot.catch((error) => {
    console.error("Bot ishlashida xatolik yuz berdi:", error.error);
  });

  const shutdown = async (signal: string): Promise<void> => {
    console.log(`${signal} qabul qilindi. Bot to‘xtatilmoqda...`);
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
      console.log("--------------------------------");
      console.log(`Bot ishga tushdi: @${botInfo.username}`);
      console.log("Bot barcha foydalanuvchilar uchun ochiq");
      console.log("--------------------------------");
    },
  });
};
