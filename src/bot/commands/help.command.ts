import { mainKeyboard } from "../keyboards/main.keyboard.js";
import type { FinanceBot } from "../../types/bot-context.js";

export const registerHelpCommand = (bot: FinanceBot): void => {
  bot.command("help", async (ctx) => {
    await ctx.reply(
      `Botdan foydalanish bo‘yicha yordam:\n\n` +
        `💸 Xarajat — yangi xarajat yozish\n` +
        `💰 Kirim — yangi kirim yozish\n` +
        `🤝 Qarz berdim — bergan qarzni yozish\n` +
        `📥 Qarz oldim — olgan qarzni yozish\n` +
        `📋 Qarzlar — ochiq qarzlarni ko‘rish\n` +
        `💵 Qarz to‘lash — qarz qoldig‘ini kamaytirish\n` +
        `📒 Operatsiyalar — kirim va xarajatlar tarixi\n` +
        `👤 Profil — shaxsiy moliyaviy holatingiz\n` +
        `📊 Hisobot — moliyaviy hisobot\n` +
        `💳 Balans — joriy balans\n\n` +
        `/start — asosiy menyu\n` +
        `/profile — shaxsiy profil\n` +
        `/help — yordam\n` +
        `/cancel — joriy amalni bekor qilish`,
      {
        reply_markup: mainKeyboard,
      },
    );
  });
};
