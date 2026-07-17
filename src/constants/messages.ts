export const MESSAGES = {
  EXPENSE_REQUEST:
    `💸 Xarajat kiritish\n\n` +
    `Xarajat miqdori va izohini kiriting.\n\n` +
    `Masalan:\n` +
    `45000 ovqat`,

  INCOME_REQUEST:
    `💰 Kirim kiritish\n\n` +
    `Kirim miqdori va izohini kiriting.\n\n` +
    `Masalan:\n` +
    `5000000 oylik`,

  DEBT_GIVEN_REQUEST:
    `🤝 Qarz berish\n\n` +
    `Kimga va qancha qarz berganingizni kiriting.\n\n` +
    `Masalan:\n` +
    `Akmal 200000`,

  DEBT_TAKEN_REQUEST:
    `📥 Qarz olish\n\n` +
    `Kimdan va qancha qarz olganingizni kiriting.\n\n` +
    `Masalan:\n` +
    `Anvar 1000000`,

  REPORT_EMPTY: `📊 Hisobot\n\n` + `Hozircha kirim va xarajatlar mavjud emas.`,

  BALANCE_EMPTY:
    `💳 Joriy balans: 0 so‘m\n\n` +
    `Kirim va xarajat qo‘shilgandan keyin balans hisoblanadi.`,

  UNKNOWN:
    `Bu xabarni hozircha tushunmadim.\n\n` +
    `Pastdagi menyudan kerakli bo‘limni tanlang.`,
} as const;
