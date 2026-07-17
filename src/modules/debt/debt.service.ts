import {
  findUserByTelegramId,
  upsertTelegramUser,
} from "../user/user.repository.js";

import {
  applyDebtPaymentRecord,
  createDebtRecord,
  findOpenDebtRecordsByUserId,
  getOpenDebtSummaryByUserId,
} from "./debt.repository.js";

import type { CreateDebtInput, PayDebtInput } from "./debt.types.js";

export const createDebt = async (input: CreateDebtInput) => {
  const user = await upsertTelegramUser({
    telegramId: input.telegramId,
    firstName: input.firstName,
    username: input.username,
  });

  return createDebtRecord({
    userId: user.id,
    type: input.type,
    personName: input.personName,
    amount: input.amount,
    description: input.description,
  });
};

export const getOpenDebts = async (telegramId: number) => {
  const user = await findUserByTelegramId(telegramId);

  if (!user) {
    return [];
  }

  return findOpenDebtRecordsByUserId(user.id);
};

export const getOpenDebtSummary = async (telegramId: number) => {
  const user = await findUserByTelegramId(telegramId);

  if (!user) {
    return { givenTotal: 0, takenTotal: 0, count: 0 };
  }

  return getOpenDebtSummaryByUserId(user.id);
};

export const payDebt = async (input: PayDebtInput) => {
  const user = await findUserByTelegramId(input.telegramId);

  if (!user) {
    return {
      kind: "NOT_FOUND",
    } as const;
  }

  return applyDebtPaymentRecord({
    userId: user.id,
    debtId: input.debtId,
    paymentAmount: input.paymentAmount,
  });
};
