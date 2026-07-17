export interface DateRange {
  from: Date;
  to: Date;
}

/*
 * O‘zbekiston vaqti UTC+5.
 * Database DateTime qiymatlarini UTC ko‘rinishida saqlaydi.
 */
const UTC_OFFSET_HOURS = 5;
const UTC_OFFSET_MS = UTC_OFFSET_HOURS * 60 * 60 * 1000;

const getTashkentDateParts = (date: Date) => {
  const shiftedDate = new Date(date.getTime() + UTC_OFFSET_MS);

  return {
    year: shiftedDate.getUTCFullYear(),
    month: shiftedDate.getUTCMonth(),
    day: shiftedDate.getUTCDate(),
  };
};

export const getTodayRange = (now: Date = new Date()): DateRange => {
  const { year, month, day } = getTashkentDateParts(now);

  const from = new Date(Date.UTC(year, month, day) - UTC_OFFSET_MS);

  const to = new Date(from.getTime() + 24 * 60 * 60 * 1000);

  return {
    from,
    to,
  };
};

export const getCurrentMonthRange = (now: Date = new Date()): DateRange => {
  const { year, month } = getTashkentDateParts(now);

  const from = new Date(Date.UTC(year, month, 1) - UTC_OFFSET_MS);

  const to = new Date(Date.UTC(year, month + 1, 1) - UTC_OFFSET_MS);

  return {
    from,
    to,
  };
};

export const formatDateUz = (date: Date): string => {
  return new Intl.DateTimeFormat("uz-UZ", {
    timeZone: "Asia/Tashkent",
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
  }).format(date);
};

export const formatDateTimeUz = (date: Date): string => {
  return new Intl.DateTimeFormat("uz-UZ", {
    timeZone: "Asia/Tashkent",
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
    hourCycle: "h23",
  }).format(date);
};
