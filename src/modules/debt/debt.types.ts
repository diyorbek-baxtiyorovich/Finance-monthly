export const DEBT_TYPES = {
  GIVEN: "GIVEN",
  TAKEN: "TAKEN",
} as const;

export type DebtType = (typeof DEBT_TYPES)[keyof typeof DEBT_TYPES];

export interface CreateDebtInput {
  telegramId: number;
  firstName?: string;
  username?: string;

  type: DebtType;
  personName: string;
  amount: number;
  description?: string;
}

export interface CreateDebtRecordInput {
  userId: number;
  type: DebtType;
  personName: string;
  amount: number;
  description?: string;
}

export interface ApplyDebtPaymentRecordInput {
  userId: number;
  debtId: number;
  paymentAmount: number;
}

export interface PayDebtInput {
  telegramId: number;
  debtId: number;
  paymentAmount: number;
}
