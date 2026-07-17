export interface DebtInput {
  personName: string;
  amount: number;
}

export interface DebtPaymentInput {
  debtId: number;
  paymentAmount: number;
}

const parseAmount = (value: string): number | null => {
  const normalizedValue = value.replace(/[\s,_]/g, "");

  if (!/^\d+$/.test(normalizedValue)) {
    return null;
  }

  const amount = Number(normalizedValue);

  if (!Number.isSafeInteger(amount) || amount <= 0) {
    return null;
  }

  return amount;
};

export const parseDebtPaymentAmount = (text: string): number | null => {
  return parseAmount(text.trim());
};

export const parseDebtInput = (text: string): DebtInput | null => {
  const parts = text.trim().split(/\s+/);

  if (parts.length < 2) {
    return null;
  }

  const amountText = parts.pop();

  if (!amountText) {
    return null;
  }

  const amount = parseAmount(amountText);
  const personName = parts.join(" ").trim();

  if (amount === null || !personName) {
    return null;
  }

  return {
    personName,
    amount,
  };
};

export const parseDebtPaymentInput = (
  text: string,
): DebtPaymentInput | null => {
  const parts = text.trim().split(/\s+/);

  if (parts.length !== 2) {
    return null;
  }

  const [debtIdText, paymentAmountText] = parts;

  if (!debtIdText || !paymentAmountText) {
    return null;
  }

  // "#3 50000" formatini ham qabul qiladi
  const debtId = parseAmount(debtIdText.replace(/^#/, ""));

  const paymentAmount = parseAmount(paymentAmountText);

  if (debtId === null || paymentAmount === null) {
    return null;
  }

  return {
    debtId,
    paymentAmount,
  };
};
