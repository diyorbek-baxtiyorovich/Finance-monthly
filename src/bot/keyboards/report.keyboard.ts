import { InlineKeyboard } from "grammy";

export const REPORT_CALLBACKS = {
  TODAY: "report:today",
  MONTH: "report:month",
  ALL: "report:all",
} as const;

export const reportKeyboard = new InlineKeyboard()
  .text("📅 Bugun", REPORT_CALLBACKS.TODAY)
  .text("🗓 Shu oy", REPORT_CALLBACKS.MONTH)
  .row()
  .text("📚 Umumiy", REPORT_CALLBACKS.ALL);
