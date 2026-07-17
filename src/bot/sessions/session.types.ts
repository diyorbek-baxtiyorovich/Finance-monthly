export const SESSION_STEPS = {
  IDLE: "IDLE",

  WAITING_EXPENSE: "WAITING_EXPENSE",
  WAITING_INCOME: "WAITING_INCOME",

  WAITING_DEBT_GIVEN: "WAITING_DEBT_GIVEN",
  WAITING_DEBT_TAKEN: "WAITING_DEBT_TAKEN",
  WAITING_DEBT_PAYMENT: "WAITING_DEBT_PAYMENT",
} as const;

export type SessionStep = (typeof SESSION_STEPS)[keyof typeof SESSION_STEPS];

export interface SessionData {
  step: SessionStep;
  selectedDebtId: number | null;
}

export const createInitialSession = (): SessionData => ({
  step: SESSION_STEPS.IDLE,
  selectedDebtId: null,
});
