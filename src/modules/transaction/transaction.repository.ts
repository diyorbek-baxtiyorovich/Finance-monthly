import { prisma } from "../../database/prisma.js";
import type { DateRange } from "../../utils/date-range.js";

import type {
  TransactionSummary,
  TransactionType,
} from "./transaction.types.js";

export interface CreateTransactionRecordInput {
  userId: number;
  type: TransactionType;
  amount: number;
  description: string;
}

export const createTransactionRecord = async (
  input: CreateTransactionRecordInput,
) => {
  return prisma.transaction.create({
    data: {
      userId: input.userId,
      type: input.type,
      amount: input.amount,
      description: input.description,
    },
  });
};

export const getTransactionSummaryByUserId = async (
  userId: number,
  range?: DateRange,
): Promise<TransactionSummary> => {
  const dateFilter = range
    ? {
        createdAt: {
          gte: range.from,
          lt: range.to,
        },
      }
    : {};

  const [incomeResult, expenseResult, transactionCount] =
    await prisma.$transaction([
      prisma.transaction.aggregate({
        where: {
          userId,
          type: "INCOME",
          deletedAt: null,
          ...dateFilter,
        },
        _sum: {
          amount: true,
        },
      }),

      prisma.transaction.aggregate({
        where: {
          userId,
          type: "EXPENSE",
          deletedAt: null,
          ...dateFilter,
        },
        _sum: {
          amount: true,
        },
      }),

      prisma.transaction.count({
        where: {
          userId,
          deletedAt: null,
          ...dateFilter,
        },
      }),
    ]);

  const totalIncome = incomeResult._sum.amount ?? 0;
  const totalExpense = expenseResult._sum.amount ?? 0;

  return {
    totalIncome,
    totalExpense,
    balance: totalIncome - totalExpense,
    transactionCount,
  };
};

export const findTransactionsByUserId = async (
  userId: number,
  range?: DateRange,
  take = 10,
) => {
  const dateFilter = range
    ? {
        createdAt: {
          gte: range.from,
          lt: range.to,
        },
      }
    : {};

  return prisma.transaction.findMany({
    where: {
      userId,
      deletedAt: null,
      ...dateFilter,
    },
    orderBy: {
      createdAt: "desc",
    },
    take,
  });
};

export const findTransactionByIdAndUserId = async (
  transactionId: number,
  userId: number,
) => {
  return prisma.transaction.findFirst({
    where: {
      id: transactionId,
      userId,
      deletedAt: null,
    },
  });
};

export const softDeleteTransactionRecord = async (
  transactionId: number,
  userId: number,
) => {
  return prisma.transaction.updateMany({
    where: {
      id: transactionId,
      userId,
      deletedAt: null,
    },
    data: {
      deletedAt: new Date(),
    },
  });
};
