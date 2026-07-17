export const REPORT_PERIODS = {
  TODAY: "TODAY",
  MONTH: "MONTH",
  ALL: "ALL",
} as const;

export type ReportPeriod = (typeof REPORT_PERIODS)[keyof typeof REPORT_PERIODS];
