import { BUTTONS } from "../../constants/buttons.js";
import { MESSAGES } from "../../constants/messages.js";
import { getOpenDebts } from "../../modules/debt/debt.service.js";
import { DEBT_TYPES } from "../../modules/debt/debt.types.js";
import type { FinanceBot } from "../../types/bot-context.js";
import { formatMoney } from "../../utils/format-money.js";
import { formatDateTime } from "../../utils/format-date-time.js";
import { SESSION_STEPS } from "../sessions/session.types.js";

export const registerDebtHandler = (bot: FinanceBot): void => {
  bot.hears(BUTTONS.DEBT_GIVEN, async (ctx) => {
    ctx.session.step = SESSION_STEPS.WAITING_DEBT_GIVEN;

    await ctx.reply(MESSAGES.DEBT_GIVEN_REQUEST);
  });

  bot.hears(BUTTONS.DEBT_TAKEN, async (ctx) => {
    ctx.session.step = SESSION_STEPS.WAITING_DEBT_TAKEN;

    await ctx.reply(MESSAGES.DEBT_TAKEN_REQUEST);
  });

  bot.hears(BUTTONS.DEBTS, async (ctx) => {
    if (!ctx.from) {
      await ctx.reply(`Foydalanuvchi ma’lumotini aniqlab bo‘lmadi.`);
      return;
    }

    const debts = await getOpenDebts(ctx.from.id);

    if (debts.length === 0) {
      await ctx.reply(`📋 Ochiq qarzlar mavjud emas.`);
      return;
    }

    const debtLines = debts.map((debt) => {
      const debtTitle =
        debt.type === DEBT_TYPES.GIVEN
          ? "🤝 Men qarz berdim"
          : "📥 Men qarz oldim";

      const personLabel = debt.type === DEBT_TYPES.GIVEN ? "Kimga" : "Kimdan";

      return (
        `🆔 Qarz: #${debt.id}\n` +
        `${debtTitle}\n` +
        `👤 ${personLabel}: ${debt.personName}\n` +
        `💵 Boshlang‘ich: ${formatMoney(debt.amount)}\n` +
        `📌 Qoldiq: ${formatMoney(debt.remainingAmount)}\n` +
        `📅 Sana: ${formatDateTime(debt.createdAt)}`
      );
    });

    await ctx.reply(
      `📋 Ochiq qarzlar\n\n` + debtLines.join("\n\n━━━━━━━━━━━━━━\n\n"),
    );
  });

  bot.hears(BUTTONS.DEBT_PAYMENT, async (ctx) => {
    if (!ctx.from) {
      await ctx.reply(`Foydalanuvchi ma’lumotini aniqlab bo‘lmadi.`);
      return;
    }

    const debts = await getOpenDebts(ctx.from.id);

    if (debts.length === 0) {
      await ctx.reply(`📋 To‘lanadigan ochiq qarz mavjud emas.`);
      return;
    }

    ctx.session.step = SESSION_STEPS.IDLE;
    ctx.session.selectedDebtId = null;

    const debtKeyboard = new InlineKeyboard();

    for (const debt of debts) {
      const icon = debt.type === DEBT_TYPES.GIVEN ? "🤝" : "📥";
      debtKeyboard
        .text(
          `${icon} ${debt.personName} — ${formatMoney(debt.remainingAmount)}`,
          `debt_payment:${debt.id}`,
        )
        .row();
    }

    await ctx.reply(
      `💵 Qarz to‘lash\n\n` +
        `To‘lov qilinadigan qarzni tanlang:`,
      { reply_markup: debtKeyboard },
    );
  });

  bot.callbackQuery(/^debt_payment:(\d+)$/, async (ctx) => {
    await ctx.answerCallbackQuery();

    const debtId = Number(ctx.match[1]);
    const debts = await getOpenDebts(ctx.from.id);
    const debt = debts.find((item) => item.id === debtId);

    if (!debt) {
      await ctx.reply(`❌ Bu qarz topilmadi yoki allaqachon yopilgan.`);
      return;
    }

    ctx.session.selectedDebtId = debt.id;
    ctx.session.step = SESSION_STEPS.WAITING_DEBT_PAYMENT;

    const direction =
      debt.type === DEBT_TYPES.GIVEN
        ? "Menga qaytariladigan qarz"
        : "Men qaytaradigan qarz";

    await ctx.reply(
      `💵 To‘lov miqdorini kiriting\n\n` +
        `👤 ${debt.personName}\n` +
        `↔️ ${direction}\n` +
        `📌 Qoldiq: ${formatMoney(debt.remainingAmount)}\n\n` +
        `Masalan: 50000\n` +
        `/cancel — amalni bekor qilish`,
    );
  });
};
import { InlineKeyboard } from "grammy";
