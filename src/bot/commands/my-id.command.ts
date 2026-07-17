import type { FinanceBot } from "../../types/bot-context.js";

export const registerMyIdCommand = (bot: FinanceBot): void => {
  bot.command("myid", async (ctx) => {
    if (!ctx.from) {
      await ctx.reply(`Foydalanuvchi ma’lumotini aniqlab bo‘lmadi.`);
      return;
    }

    await ctx.reply(
      `🆔 Sizning Telegram ID raqamingiz:\n\n` + `<code>${ctx.from.id}</code>`,
      {
        parse_mode: "HTML",
      },
    );
  });
};
