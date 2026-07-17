import {
  findUserByTelegramId,
  upsertTelegramUser,
} from "../user/user.repository.js";

import {
  createTransactionRecord,
  findTransactionByIdAndUserId,
  findTransactionsByUserId,
  getTransactionSummaryByUserId,
  softDeleteTransactionRecord,
} from "./transaction.repository.js";

import type {
  CreateTransactionInput,
  TransactionSummary,
} from "./transaction.types.js";

export const createTransaction = async (input: CreateTransactionInput) => {
  const user = await upsertTelegramUser({
    telegramId: input.telegramId,
    firstName: input.firstName,
    username: input.username,
  });

  return createTransactionRecord({
    userId: user.id,
    type: input.type,
    amount: input.amount,
    description: input.description,
  });
};

export const getTransactionSummary = async (
  telegramId: number,
): Promise<TransactionSummary> => {
  const user = await findUserByTelegramId(telegramId);

  if (!user) {
    return {
      totalIncome: 0,
      totalExpense: 0,
      balance: 0,
      transactionCount: 0,
    };
  }

  return getTransactionSummaryByUserId(user.id);
};

export const getRecentTransactions = async (telegramId: number, take = 10) => {
  const user = await findUserByTelegramId(telegramId);

  if (!user) {
    return [];
  }

  return findTransactionsByUserId(user.id, undefined, take);
};

export const getTransactionForDelete = async (
  telegramId: number,
  transactionId: number,
) => {
  const user = await findUserByTelegramId(telegramId);

  if (!user) {
    return null;
  }

  return findTransactionByIdAndUserId(transactionId, user.id);
};

export const deleteTransaction = async (
  telegramId: number,
  transactionId: number,
) => {
  const user = await findUserByTelegramId(telegramId);

  if (!user) {
    return {
      kind: "NOT_FOUND",
    } as const;
  }

  const result = await softDeleteTransactionRecord(transactionId, user.id);

  if (result.count === 0) {
    return {
      kind: "NOT_FOUND",
    } as const;
  }

  return {
    kind: "DELETED",
  } as const;
};
