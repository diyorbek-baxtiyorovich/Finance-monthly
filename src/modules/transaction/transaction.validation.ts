export interface TransactionInput {
  amount: number;
  description: string;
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

export const parseTransactionInput = (
  text: string,
): TransactionInput | null => {
  const [amountText, ...descriptionParts] = text.trim().split(/\s+/);

  if (!amountText || descriptionParts.length === 0) {
    return null;
  }

  const amount = parseAmount(amountText);
  const description = descriptionParts.join(" ").trim();

  if (amount === null || !description) {
    return null;
  }

  return {
    amount,
    description,
  };
};
