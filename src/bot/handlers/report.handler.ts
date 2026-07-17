import { BUTTONS } from "../../constants/buttons.js";
import { getFinancialReport } from "../../modules/report/report.service.js";
import {
  REPORT_PERIODS,
  type ReportPeriod,
} from "../../modules/report/report.types.js";
import { getTransactionSummary } from "../../modules/transaction/transaction.service.js";
import { TRANSACTION_TYPES } from "../../modules/transaction/transaction.types.js";
import type { FinanceBot } from "../../types/bot-context.js";
import { formatDateTimeUz } from "../../utils/date-range.js";
import { formatMoney } from "../../utils/format-money.js";
import {
  REPORT_CALLBACKS,
  reportKeyboard,
} from "../keyboards/report.keyboard.js";

const getPeriodTitle = (period: ReportPeriod): string => {
  switch (period) {
    case REPORT_PERIODS.TODAY:
      return "📅 Bugungi hisobot";

    case REPORT_PERIODS.MONTH:
      return "🗓 Shu oylik hisobot";

    case REPORT_PERIODS.ALL:
      return "📚 Umumiy hisobot";
  }
};

export const registerReportHandler = (bot: FinanceBot): void => {
  bot.hears(BUTTONS.REPORT, async (ctx) => {
    await ctx.reply(`📊 Hisobot davrini tanlang:`, {
      reply_markup: reportKeyboard,
    });
  });

  bot.hears(BUTTONS.BALANCE, async (ctx) => {
    if (!ctx.from) {
      await ctx.reply(`Foydalanuvchi ma’lumotini aniqlab bo‘lmadi.`);
      return;
    }

    const summary = await getTransactionSummary(ctx.from.id);

    const balanceStatus =
      summary.balance > 0
        ? "🟢 Ijobiy"
        : summary.balance < 0
          ? "🔴 Salbiy"
          : "⚪ Muvozanatda";

    await ctx.reply(
      `💳 MOLIYAVIY BALANS\n` +
        `━━━━━━━━━━━━━━\n\n` +
        `💰 Jami kirim\n` +
        `${formatMoney(summary.totalIncome)}\n\n` +
        `💸 Jami xarajat\n` +
        `${formatMoney(summary.totalExpense)}\n\n` +
        `━━━━━━━━━━━━━━\n` +
        `💳 SOF BALANS\n` +
        `${formatMoney(summary.balance)}\n\n` +
        `${balanceStatus}\n` +
        `📒 Operatsiyalar: ${summary.transactionCount} ta`,
    );
  });

  bot.callbackQuery(
    [REPORT_CALLBACKS.TODAY, REPORT_CALLBACKS.MONTH, REPORT_CALLBACKS.ALL],
    async (ctx) => {
      /*
       * Tugma ustidagi loading belgisini yopadi.
       */
      await ctx.answerCallbackQuery();

      const callbackData = ctx.callbackQuery.data;

      let period: ReportPeriod;

      switch (callbackData) {
        case REPORT_CALLBACKS.TODAY:
          period = REPORT_PERIODS.TODAY;
          break;

        case REPORT_CALLBACKS.MONTH:
          period = REPORT_PERIODS.MONTH;
          break;

        case REPORT_CALLBACKS.ALL:
        default:
          period = REPORT_PERIODS.ALL;
          break;
      }

      const report = await getFinancialReport(ctx.from.id, period);

      const { summary, transactions } = report;

      const transactionLines = transactions.map((transaction) => {
        const icon =
          transaction.type === TRANSACTION_TYPES.INCOME ? "💰" : "💸";

        const sign = transaction.type === TRANSACTION_TYPES.INCOME ? "+" : "-";

        return (
          `${icon} ${sign}${formatMoney(transaction.amount)}\n` +
          `📝 ${transaction.description}\n` +
          `🕐 ${formatDateTimeUz(transaction.createdAt)}`
        );
      });

      const transactionSection =
        transactionLines.length > 0
          ? transactionLines.join("\n\n━━━━━━━━━━━━━━\n\n")
          : `Bu davrda operatsiyalar mavjud emas.`;

      await ctx.reply(
        `${getPeriodTitle(period)}\n\n` +
          `💰 Kirim: ${formatMoney(summary.totalIncome)}\n` +
          `💸 Xarajat: ${formatMoney(summary.totalExpense)}\n` +
          `💳 Natija: ${formatMoney(summary.balance)}\n` +
          `🔢 Operatsiyalar: ${summary.transactionCount} ta\n\n` +
          `Oxirgi operatsiyalar:\n\n` +
          transactionSection,
        {
          reply_markup: reportKeyboard,
        },
      );
    },
  );
};
