import { BUTTONS } from "../../constants/buttons.js";
import { getOpenDebtSummary } from "../../modules/debt/debt.service.js";
import { getTransactionSummary } from "../../modules/transaction/transaction.service.js";
import { findUserByTelegramId } from "../../modules/user/user.repository.js";
import type { BotContext, FinanceBot } from "../../types/bot-context.js";
import { formatDateUz } from "../../utils/date-range.js";
import { formatMoney } from "../../utils/format-money.js";

const sendProfile = async (ctx: BotContext): Promise<void> => {
  if (!ctx.from) {
    return;
  }

  const user = await findUserByTelegramId(ctx.from.id);

  if (!user) {
    await ctx.reply(`❌ Profil ma’lumotlari topilmadi.`);
    return;
  }

  const [summary, debtSummary] = await Promise.all([
    getTransactionSummary(ctx.from.id),
    getOpenDebtSummary(ctx.from.id),
  ]);

  const username = user.username ? `@${user.username}` : `O‘rnatilmagan`;

  await ctx.reply(
    `👤 MENING PROFILIM\n` +
      `━━━━━━━━━━━━━━\n` +
      `🧑 Ism: ${user.firstName ?? "Ko‘rsatilmagan"}\n` +
      `🔗 Username: ${username}\n` +
      `🆔 Telegram ID: ${user.telegramId.toString()}\n` +
      `📅 A’zo bo‘lgan: ${formatDateUz(user.createdAt)}\n\n` +
      `💳 MOLIYAVIY HOLAT\n` +
      `━━━━━━━━━━━━━━\n` +
      `💰 Jami kirim: ${formatMoney(summary.totalIncome)}\n` +
      `💸 Jami xarajat: ${formatMoney(summary.totalExpense)}\n` +
      `💳 Sof balans: ${formatMoney(summary.balance)}\n` +
      `📒 Operatsiyalar: ${summary.transactionCount} ta\n\n` +
      `🤝 QARZLAR\n` +
      `━━━━━━━━━━━━━━\n` +
      `↙️ Menga qaytadi: ${formatMoney(debtSummary.givenTotal)}\n` +
      `↗️ Men qaytaraman: ${formatMoney(debtSummary.takenTotal)}\n` +
      `📋 Ochiq qarzlar: ${debtSummary.count} ta`,
  );
};

export const registerProfileHandler = (bot: FinanceBot): void => {
  bot.command("profile", sendProfile);
  bot.hears(BUTTONS.PROFILE, sendProfile);
};
