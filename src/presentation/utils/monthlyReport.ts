import { TFunction } from 'i18next';
import { MonthlyReportData } from '../../domain/services/MonthlyReportCalculator';
import { getMonthKey } from '../../domain/utils/date';
import { formatNumber } from './format';

export const buildMonthlyReportMessage = (
  report: MonthlyReportData,
  t: TFunction,
  language: string,
): string => {
  const plural = (key: 'outings' | 'kilometers', value: number): string =>
    t(`report.${key}`, {
      count: value,
      value: formatNumber(value, language),
    });
  const joinItems = (items: string[]): string =>
    items.length > 1
      ? `${items.slice(0, -1).join(', ')} ${t('common.and')} ${
          items[items.length - 1]
        }`
      : items[0] ?? '';
  const achievements = [plural('outings', report.monthOutings)];
  const hasDistanceGoal = report.sport.goals.some(goal => goal.unit === 'km');
  if (hasDistanceGoal || report.monthDistanceKm > 0) {
    achievements.push(plural('kilometers', report.monthDistanceKm));
  }
  let message = t('report.monthlySummary', {
    month: t(`months.${getMonthKey(report.month)}`),
    items: joinItems(achievements),
  });
  const remainingItems: string[] = [];
  if (
    report.sport.goals.some(goal => goal.unit === 'outings') &&
    report.remainingOutings !== undefined &&
    report.remainingOutings > 0
  ) {
    remainingItems.push(plural('outings', report.remainingOutings));
  }
  if (
    hasDistanceGoal &&
    report.remainingDistanceKm !== undefined &&
    report.remainingDistanceKm > 0
  ) {
    remainingItems.push(plural('kilometers', report.remainingDistanceKm));
  }
  message += remainingItems.length
    ? ` ${t('report.remaining', { items: joinItems(remainingItems) })}`
    : ` ${t('report.allGoalsReached')}`;
  return message;
};
