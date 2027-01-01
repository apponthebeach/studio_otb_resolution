const pad = (value: number): string => String(value).padStart(2, '0');

export const toISODate = (date: Date): string =>
  `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}`;

export const isValidISODate = (value: string): boolean => {
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(value);
  if (!match) {
    return false;
  }
  const year = Number(match[1]);
  const month = Number(match[2]);
  const day = Number(match[3]);
  const date = new Date(Date.UTC(year, month - 1, day));
  return (
    date.getUTCFullYear() === year &&
    date.getUTCMonth() === month - 1 &&
    date.getUTCDate() === day
  );
};

export const getDaysRemainingInYear = (
  year: number,
  isoDate: string,
): number => {
  if (!isValidISODate(isoDate)) {
    return 0;
  }
  const [dateYear, month, day] = isoDate.split('-').map(Number);
  if (dateYear !== year) {
    return 0;
  }
  const current = Date.UTC(year, month - 1, day);
  const end = Date.UTC(year + 1, 0, 1);
  return Math.max(0, Math.round((end - current) / 86_400_000));
};

const monthKeys = [
  'january',
  'february',
  'march',
  'april',
  'may',
  'june',
  'july',
  'august',
  'september',
  'october',
  'november',
  'december',
] as const;

export const getMonthKey = (month: number): string =>
  monthKeys[month - 1] ?? '';
