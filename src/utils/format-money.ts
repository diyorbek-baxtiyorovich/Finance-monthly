export const formatMoney = (amount: number): string => {
  return `${new Intl.NumberFormat("uz-UZ").format(amount)} so‘m`;
};
