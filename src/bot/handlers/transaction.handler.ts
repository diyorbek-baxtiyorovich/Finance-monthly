import { BUTTONS } from "../../constants/buttons.js";
import {
  deleteTransaction,
  getRecentTransactions,
  getTransactionForDelete,
} from "../../modules/transaction/transaction.service.js";
import { TRANSACTION_TYPES } from "../../modules/transaction/transaction.types.js";
import type { FinanceBot } from "../../types/bot-context.js";
import { formatDateTimeUz } from "../../utils/date-range.js";
import { formatMoney } from "../../utils/format-money.js";
import {
  createDeleteConfirmationKeyboard,
  createTransactionKeyboard,
  TRANSACTION_CALLBACKS,
} from "../keyboards/transaction.keyboard.js";

const parseCallbackId = (value: string | undefined): number | null => {
  if (!value) {
    return null;
  }

  const id = Number(value);

  if (!Number.isSafeInteger(id) || id <= 0) {
    return null;
  }

  return id;
};

export const registerTransactionHandler = (bot: FinanceBot): void => {
  bot.hears(BUTTONS.TRANSACTIONS, async (ctx) => {
    if (!ctx.from) {
      await ctx.reply(`Foydalanuvchi ma’lumotini aniqlab bo‘lmadi.`);
      return;
    }

    const transactions = await getRecentTransactions(ctx.from.id, 10);

    if (transactions.length === 0) {
      await ctx.reply(`📒 Hozircha kirim yoki xarajat mavjud emas.`);
      return;
    }

    const transactionLines = transactions.map((transaction) => {
      const isIncome = transaction.type === TRANSACTION_TYPES.INCOME;

      const icon = isIncome ? "💰" : "💸";
      const sign = isIncome ? "+" : "-";

      return (
        `🆔 #${transaction.id}\n` +
        `${icon} ${sign}${formatMoney(transaction.amount)}\n` +
        `📝 ${transaction.description}\n` +
        `🕐 ${formatDateTimeUz(transaction.createdAt)}`
      );
    });

    await ctx.reply(
      `📒 Oxirgi operatsiyalar\n\n` +
        transactionLines.join("\n\n━━━━━━━━━━━━━━\n\n") +
        `\n\nO‘chirish uchun pastdagi operatsiyani tanlang:`,
      {
        reply_markup: createTransactionKeyboard(transactions),
      },
    );
  });

  bot.callbackQuery(/^transaction:request-delete:(\d+)$/, async (ctx) => {
    await ctx.answerCallbackQuery();

    const transactionId = parseCallbackId(ctx.match[1]);

    if (transactionId === null) {
      await ctx.reply(`❌ Operatsiya raqami noto‘g‘ri.`);
      return;
    }

    const transaction = await getTransactionForDelete(
      ctx.from.id,
      transactionId,
    );

    if (!transaction) {
      await ctx.reply(
        `❌ #${transactionId} operatsiya topilmadi yoki avval o‘chirilgan.`,
      );
      return;
    }

    const isIncome = transaction.type === TRANSACTION_TYPES.INCOME;

    const operationName = isIncome ? "Kirim" : "Xarajat";

    await ctx.reply(
      `⚠️ Operatsiyani o‘chirmoqchimisiz?\n\n` +
        `🆔 #${transaction.id}\n` +
        `📌 Turi: ${operationName}\n` +
        `💵 Miqdor: ${formatMoney(transaction.amount)}\n` +
        `📝 Izoh: ${transaction.description}\n` +
        `🕐 Sana: ${formatDateTimeUz(transaction.createdAt)}`,
      {
        reply_markup: createDeleteConfirmationKeyboard(transaction.id),
      },
    );
  });

  bot.callbackQuery(/^transaction:confirm-delete:(\d+)$/, async (ctx) => {
    await ctx.answerCallbackQuery();

    const transactionId = parseCallbackId(ctx.match[1]);

    if (transactionId === null) {
      await ctx.editMessageText(`❌ Operatsiya raqami noto‘g‘ri.`);
      return;
    }

    const result = await deleteTransaction(ctx.from.id, transactionId);

    if (result.kind === "NOT_FOUND") {
      await ctx.editMessageText(
        `❌ #${transactionId} operatsiya topilmadi yoki avval o‘chirilgan.`,
      );
      return;
    }

    await ctx.editMessageText(
      `✅ #${transactionId} operatsiya o‘chirildi.\n\n` +
        `Hisobot va balans avtomatik yangilandi.`,
    );
  });

  bot.callbackQuery(TRANSACTION_CALLBACKS.CANCEL_DELETE, async (ctx) => {
    await ctx.answerCallbackQuery({
      text: `O‘chirish bekor qilindi`,
    });

    await ctx.editMessageText(`❌ Operatsiyani o‘chirish bekor qilindi.`);
  });
};
