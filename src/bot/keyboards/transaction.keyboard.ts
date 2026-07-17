import { InlineKeyboard } from "grammy";

import { formatMoney } from "../../utils/format-money.js";

export const TRANSACTION_CALLBACKS = {
  REQUEST_DELETE: "transaction:request-delete:",
  CONFIRM_DELETE: "transaction:confirm-delete:",
  CANCEL_DELETE: "transaction:cancel-delete",
} as const;

interface TransactionKeyboardItem {
  id: number;
  amount: number;
}

export const createTransactionKeyboard = (
  transactions: TransactionKeyboardItem[],
): InlineKeyboard => {
  const keyboard = new InlineKeyboard();

  transactions.forEach((transaction) => {
    keyboard
      .text(
        `🗑 #${transaction.id} — ${formatMoney(transaction.amount)}`,
        `${TRANSACTION_CALLBACKS.REQUEST_DELETE}${transaction.id}`,
      )
      .row();
  });

  return keyboard;
};

export const createDeleteConfirmationKeyboard = (
  transactionId: number,
): InlineKeyboard => {
  return new InlineKeyboard()
    .text(
      "✅ Ha, o‘chirish",
      `${TRANSACTION_CALLBACKS.CONFIRM_DELETE}${transactionId}`,
    )
    .text("❌ Bekor qilish", TRANSACTION_CALLBACKS.CANCEL_DELETE);
};
