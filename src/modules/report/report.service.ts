import {
  findTransactionsByUserId,
  getTransactionSummaryByUserId,
} from "../transaction/transaction.repository.js";

import { findUserByTelegramId } from "../user/user.repository.js";

import {
  getCurrentMonthRange,
  getTodayRange,
  type DateRange,
} from "../../utils/date-range.js";

import { REPORT_PERIODS, type ReportPeriod } from "./report.types.js";

const getReportRange = (period: ReportPeriod): DateRange | undefined => {
  switch (period) {
    case REPORT_PERIODS.TODAY:
      return getTodayRange();

    case REPORT_PERIODS.MONTH:
      return getCurrentMonthRange();

    case REPORT_PERIODS.ALL:
    default:
      return undefined;
  }
};

export const getFinancialReport = async (
  telegramId: number,
  period: ReportPeriod,
) => {
  const user = await findUserByTelegramId(telegramId);
  const range = getReportRange(period);

  if (!user) {
    return {
      summary: {
        totalIncome: 0,
        totalExpense: 0,
        balance: 0,
        transactionCount: 0,
      },
      transactions: [],
    };
  }

  const [summary, transactions] = await Promise.all([
    getTransactionSummaryByUserId(user.id, range),
    findTransactionsByUserId(user.id, range, 10),
  ]);

  return {
    summary,
    transactions,
  };
};
