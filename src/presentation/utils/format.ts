import { TFunction } from 'i18next';
import { DomainError } from '../../domain/errors/DomainError';
import { getMonthKey } from '../../domain/utils/date';

export const formatNumber = (value: number, language: string): string => {
  const locale = language.startsWith('fr') ? 'fr-FR' : 'en-US';
  try {
    return new Intl.NumberFormat(locale, {
      maximumFractionDigits: 1,
    }).format(value);
  } catch {
    return String(Math.round(value * 10) / 10);
  }
};

export const formatActivityDate = (isoDate: string, t: TFunction): string => {
  const [year, month, day] = isoDate.split('-').map(Number);
  return `${day} ${t(`months.${getMonthKey(month)}`)} ${year}`;
};

export const getErrorMessage = (error: unknown, t: TFunction): string =>
  error instanceof DomainError
    ? t(`errors.${error.code}`)
    : t('errors.generic');
