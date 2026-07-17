import { SESSION_STEPS } from "../sessions/session.types.js";
import { mainKeyboard } from "../keyboards/main.keyboard.js";
import type { FinanceBot } from "../../types/bot-context.js";

export const registerStartCommand = (bot: FinanceBot): void => {
  bot.command("start", async (ctx) => {
    ctx.session.step = SESSION_STEPS.IDLE;
    ctx.session.selectedDebtId = null;

    const firstName = ctx.from?.first_name ?? "foydalanuvchi";

    await ctx.reply(
      `👋 Assalomu alaykum, ${firstName}!\n\n` +
        `💼 Shaxsiy moliyaviy yordamchingizga xush kelibsiz.\n\n` +
        `Bu yerda siz:\n` +
        `💰 kirimlarni saqlashingiz\n` +
        `💸 xarajatlarni nazorat qilishingiz\n` +
        `🤝 qarzlarni boshqarishingiz\n` +
        `📊 moliyaviy hisobotlarni ko‘rishingiz\n` +
        `👤 shaxsiy profilingizni kuzatishingiz mumkin\n\n` +
        `👇 Davom etish uchun kerakli bo‘limni tanlang`,
      {
        reply_markup: mainKeyboard,
      },
    );
  });
};
