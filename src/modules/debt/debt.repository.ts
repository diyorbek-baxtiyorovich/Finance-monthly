import { prisma } from "../../database/prisma.js";

import type {
  ApplyDebtPaymentRecordInput,
  CreateDebtRecordInput,
} from "./debt.types.js";

export const createDebtRecord = async (input: CreateDebtRecordInput) => {
  return prisma.debt.create({
    data: {
      userId: input.userId,
      type: input.type,
      status: "OPEN",
      personName: input.personName,
      amount: input.amount,
      remainingAmount: input.amount,
      description: input.description ?? null,
    },
  });
};

export const findOpenDebtRecordsByUserId = async (userId: number) => {
  return prisma.debt.findMany({
    where: {
      userId,
      status: "OPEN",
    },
    orderBy: {
      createdAt: "desc",
    },
    take: 20,
  });
};

export const getOpenDebtSummaryByUserId = async (userId: number) => {
  const [given, taken, count] = await prisma.$transaction([
    prisma.debt.aggregate({
      where: { userId, status: "OPEN", type: "GIVEN" },
      _sum: { remainingAmount: true },
    }),
    prisma.debt.aggregate({
      where: { userId, status: "OPEN", type: "TAKEN" },
      _sum: { remainingAmount: true },
    }),
    prisma.debt.count({
      where: { userId, status: "OPEN" },
    }),
  ]);

  return {
    givenTotal: given._sum.remainingAmount ?? 0,
    takenTotal: taken._sum.remainingAmount ?? 0,
    count,
  };
};

export const applyDebtPaymentRecord = async (
  input: ApplyDebtPaymentRecordInput,
) => {
  return prisma.$transaction(async (tx) => {
    const debt = await tx.debt.findFirst({
      where: {
        id: input.debtId,
        userId: input.userId,
        status: "OPEN",
      },
    });

    if (!debt) {
      return {
        kind: "NOT_FOUND",
      } as const;
    }

    if (input.paymentAmount > debt.remainingAmount) {
      return {
        kind: "AMOUNT_EXCEEDS_REMAINING",
        remainingAmount: debt.remainingAmount,
      } as const;
    }

    const newRemainingAmount = debt.remainingAmount - input.paymentAmount;

    const isClosed = newRemainingAmount === 0;

    const payment = await tx.debtPayment.create({
      data: {
        debtId: debt.id,
        amount: input.paymentAmount,
      },
    });

    const updatedDebt = await tx.debt.update({
      where: {
        id: debt.id,
      },
      data: {
        remainingAmount: newRemainingAmount,
        status: isClosed ? "CLOSED" : "OPEN",
        closedAt: isClosed ? new Date() : null,
      },
    });

    return {
      kind: isClosed ? "CLOSED" : "PARTIAL",
      debt: updatedDebt,
      payment,
    } as const;
  });
};
