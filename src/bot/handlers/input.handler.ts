import { createTransaction } from "../../modules/transaction/transaction.service.js";

import { TRANSACTION_TYPES } from "../../modules/transaction/transaction.types.js";

import { parseTransactionInput } from "../../modules/transaction/transaction.validation.js";

import {
  parseDebtInput,
  parseDebtPaymentAmount,
} from "../../modules/debt/debt.validation.js";

import type { FinanceBot } from "../../types/bot-context.js";

import { formatMoney } from "../../utils/format-money.js";
import { formatDateTime } from "../../utils/format-date-time.js";

import { mainKeyboard } from "../keyboards/main.keyboard.js";

import { SESSION_STEPS } from "../sessions/session.types.js";
import { createDebt } from "../../modules/debt/debt.service.js";

import { DEBT_TYPES } from "../../modules/debt/debt.types.js";

import { payDebt } from "../../modules/debt/debt.service.js";

export const registerInputHandler = (bot: FinanceBot): void => {
  bot.on("message:text", async (ctx, next) => {
    const text = ctx.message.text.trim();

    /*
     * Commandlarni oddiy ma’lumot sifatida qabul qilmaymiz.
     * Masalan: /cancel
     */
    if (text.startsWith("/")) {
      await next();
      return;
    }

    switch (ctx.session.step) {
      case SESSION_STEPS.WAITING_EXPENSE: {
        const input = parseTransactionInput(text);

        if (!input) {
          await ctx.reply(
            `❌ Ma’lumot noto‘g‘ri kiritildi.\n\n` +
              `Quyidagi ko‘rinishda yozing:\n` +
              `45000 ovqat\n\n` +
              `/cancel — amalni bekor qilish`,
          );
          return;
        }

        if (!ctx.from) {
          await ctx.reply(`Foydalanuvchi ma’lumotini aniqlab bo‘lmadi.`);
          return;
        }

        const transaction = await createTransaction({
          telegramId: ctx.from.id,
          firstName: ctx.from.first_name,
          username: ctx.from.username,
          type: TRANSACTION_TYPES.EXPENSE,
          amount: input.amount,
          description: input.description,
        });

        // Bazaga muvaffaqiyatli yozilgandan keyin IDLE qilamiz
        ctx.session.step = SESSION_STEPS.IDLE;

        await ctx.reply(
          `✅ Xarajat saqlandi\n\n` +
            `💸 Miqdor: ${formatMoney(input.amount)}\n` +
            `📝 Izoh: ${input.description}\n` +
            `📅 Sana: ${formatDateTime(transaction.createdAt)}`,
          {
            reply_markup: mainKeyboard,
          },
        );

        return;
      }

      case SESSION_STEPS.WAITING_INCOME: {
        const input = parseTransactionInput(text);

        if (!input) {
          await ctx.reply(
            `❌ Ma’lumot noto‘g‘ri kiritildi.\n\n` +
              `Quyidagi ko‘rinishda yozing:\n` +
              `5000000 oylik\n\n` +
              `/cancel — amalni bekor qilish`,
          );
          return;
        }

        if (!ctx.from) {
          await ctx.reply(`Foydalanuvchi ma’lumotini aniqlab bo‘lmadi.`);
          return;
        }

        const transaction = await createTransaction({
          telegramId: ctx.from.id,
          firstName: ctx.from.first_name,
          username: ctx.from.username,
          type: TRANSACTION_TYPES.INCOME,
          amount: input.amount,
          description: input.description,
        });

        ctx.session.step = SESSION_STEPS.IDLE;

        await ctx.reply(
          `✅ Kirim saqlandi\n\n` +
            `💰 Miqdor: ${formatMoney(input.amount)}\n` +
            `📝 Izoh: ${input.description}\n` +
            `📅 Sana: ${formatDateTime(transaction.createdAt)}`,
          {
            reply_markup: mainKeyboard,
          },
        );

        return;
      }

      case SESSION_STEPS.WAITING_DEBT_GIVEN: {
        const input = parseDebtInput(text);

        if (!input) {
          await ctx.reply(
            `❌ Ma’lumot noto‘g‘ri kiritildi.\n\n` +
              `Quyidagi ko‘rinishda yozing:\n` +
              `Akmal 200000\n\n` +
              `/cancel — amalni bekor qilish`,
          );
          return;
        }

        if (!ctx.from) {
          await ctx.reply(`Foydalanuvchi ma’lumotini aniqlab bo‘lmadi.`);
          return;
        }

        const debt = await createDebt({
          telegramId: ctx.from.id,
          firstName: ctx.from.first_name,
          username: ctx.from.username,
          type: DEBT_TYPES.GIVEN,
          personName: input.personName,
          amount: input.amount,
        });

        ctx.session.step = SESSION_STEPS.IDLE;

        await ctx.reply(
          `✅ Berilgan qarz saqlandi\n\n` +
            `👤 Kimga: ${input.personName}\n` +
            `🤝 Miqdor: ${formatMoney(input.amount)}\n` +
            `📌 Holati: ochiq\n` +
            `📅 Sana: ${formatDateTime(debt.createdAt)}`,
          {
            reply_markup: mainKeyboard,
          },
        );

        return;
      }

      case SESSION_STEPS.WAITING_DEBT_TAKEN: {
        const input = parseDebtInput(text);

        if (!input) {
          await ctx.reply(
            `❌ Ma’lumot noto‘g‘ri kiritildi.\n\n` +
              `Quyidagi ko‘rinishda yozing:\n` +
              `Anvar 1000000\n\n` +
              `/cancel — amalni bekor qilish`,
          );
          return;
        }

        if (!ctx.from) {
          await ctx.reply(`Foydalanuvchi ma’lumotini aniqlab bo‘lmadi.`);
          return;
        }

        const debt = await createDebt({
          telegramId: ctx.from.id,
          firstName: ctx.from.first_name,
          username: ctx.from.username,
          type: DEBT_TYPES.TAKEN,
          personName: input.personName,
          amount: input.amount,
        });

        ctx.session.step = SESSION_STEPS.IDLE;

        await ctx.reply(
          `✅ Olingan qarz saqlandi\n\n` +
            `👤 Kimdan: ${input.personName}\n` +
            `📥 Miqdor: ${formatMoney(input.amount)}\n` +
            `📌 Holati: ochiq\n` +
            `📅 Sana: ${formatDateTime(debt.createdAt)}`,
          {
            reply_markup: mainKeyboard,
          },
        );

        return;
      }
      case SESSION_STEPS.WAITING_DEBT_PAYMENT: {
        const paymentAmount = parseDebtPaymentAmount(text);
        const debtId = ctx.session.selectedDebtId;

        if (paymentAmount === null || debtId === null) {
          await ctx.reply(
            `❌ Ma’lumot noto‘g‘ri kiritildi.\n\n` +
              `Faqat to‘lov summasini yozing:\n` +
              `50000\n\n` +
              `/cancel — amalni bekor qilish`,
          );
          return;
        }

        if (!ctx.from) {
          await ctx.reply(`Foydalanuvchi ma’lumotini aniqlab bo‘lmadi.`);
          return;
        }

        const result = await payDebt({
          telegramId: ctx.from.id,
          debtId,
          paymentAmount,
        });

        if (result.kind === "NOT_FOUND") {
          await ctx.reply(
            `❌ Tanlangan qarz topilmadi yoki allaqachon yopilgan.\n\n` +
              `“Qarz to‘lash” tugmasidan qayta tanlang.`,
          );
          ctx.session.step = SESSION_STEPS.IDLE;
          ctx.session.selectedDebtId = null;
          return;
        }

        if (result.kind === "AMOUNT_EXCEEDS_REMAINING") {
          await ctx.reply(
            `❌ To‘lov qarz qoldig‘idan katta.\n\n` +
              `📌 Qarz qoldig‘i: ` +
              `${formatMoney(result.remainingAmount)}\n\n` +
              `Kamroq summa kiriting yoki /cancel yuboring.`,
          );
          return;
        }

        ctx.session.step = SESSION_STEPS.IDLE;
        ctx.session.selectedDebtId = null;

        const personLabel =
          result.debt.type === DEBT_TYPES.GIVEN
            ? "Kimdan qaytdi"
            : "Kimga to‘landi";

        if (result.kind === "CLOSED") {
          await ctx.reply(
            `✅ Qarz to‘liq yopildi\n\n` +
              `🆔 Qarz: #${result.debt.id}\n` +
              `👤 ${personLabel}: ${result.debt.personName}\n` +
              `💵 Oxirgi to‘lov: ` +
              `${formatMoney(result.payment.amount)}\n` +
              `📌 Qoldiq: 0 so‘m\n` +
              `📅 Sana: ${formatDateTime(result.payment.createdAt)}`,
            {
              reply_markup: mainKeyboard,
            },
          );

          return;
        }

        await ctx.reply(
          `✅ Qisman to‘lov saqlandi\n\n` +
            `🆔 Qarz: #${result.debt.id}\n` +
            `👤 ${personLabel}: ${result.debt.personName}\n` +
            `💵 To‘lov: ${formatMoney(result.payment.amount)}\n` +
            `📌 Qoldiq: ` +
            `${formatMoney(result.debt.remainingAmount)}\n` +
            `📅 Sana: ${formatDateTime(result.payment.createdAt)}`,
          {
            reply_markup: mainKeyboard,
          },
        );

        return;
      }

      case SESSION_STEPS.IDLE:
      default:
        await next();
    }
  });
};
