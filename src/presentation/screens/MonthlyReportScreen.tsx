import React, { useMemo, useState } from 'react';
import { Share, StyleSheet, Text, View } from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { useTranslation } from 'react-i18next';
import { MonthlyReportCalculator } from '../../domain/services/MonthlyReportCalculator';
import { getMonthKey } from '../../domain/utils/date';
import { container } from '../../infrastructure/di/Container';
import { Button } from '../components/Button';
import { Card } from '../components/Card';
import { Screen } from '../components/Screen';
import { SportSelector } from '../components/SportSelector';
import { RootStackParamList } from '../navigation/types';
import { useAppState } from '../state/AppStateContext';
import { theme } from '../theme/theme';
import { buildMonthlyReportMessage } from '../utils/monthlyReport';

type Props = NativeStackScreenProps<RootStackParamList, 'MonthlyReport'>;

export const MonthlyReportScreen = ({ route }: Props) => {
  const { t, i18n } = useTranslation();
  const { sports, activities, selectedSport, selectSport } = useAppState();
  const initialSport =
    sports.find(sport => sport.id === route.params?.sportId) ??
    selectedSport ??
    sports[0];
  const now = container.clock.now();
  const [sportId, setSportId] = useState(initialSport?.id ?? '');
  const [year, setYear] = useState(initialSport?.year ?? now.getFullYear());
  const [month, setMonth] = useState(
    initialSport?.year === now.getFullYear() ? now.getMonth() + 1 : 1,
  );
  const sport = sports.find(item => item.id === sportId) ?? null;
  const report = useMemo(
    () =>
      sport
        ? MonthlyReportCalculator.calculate(sport, activities, year, month)
        : null,
    [sport, activities, year, month],
  );
  const message = useMemo(
    () => (report ? buildMonthlyReportMessage(report, t, i18n.language) : ''),
    [report, t, i18n.language],
  );

  if (!sport || !report) {
    return null;
  }

  const currentYear = now.getFullYear();
  const currentMonth = now.getMonth() + 1;
  const canGoPrevious = year > sport.year || (year === sport.year && month > 1);
  const canGoNext =
    year < currentYear || (year === currentYear && month < currentMonth);

  const shiftMonth = (offset: number) => {
    let nextMonth = month + offset;
    let nextYear = year;
    if (nextMonth < 1) {
      nextMonth = 12;
      nextYear -= 1;
    }
    if (nextMonth > 12) {
      nextMonth = 1;
      nextYear += 1;
    }
    if (nextYear < sport.year) {
      return;
    }
    if (
      nextYear > currentYear ||
      (nextYear === currentYear && nextMonth > currentMonth)
    ) {
      return;
    }
    setYear(nextYear);
    setMonth(nextMonth);
  };

  return (
    <Screen>
      <Text style={styles.title}>{t('report.title')}</Text>
      <Text style={styles.label}>{t('report.sport')}</Text>
      <SportSelector
        onSelect={id => {
          const nextSport = sports.find(item => item.id === id);
          setSportId(id);
          selectSport(id);
          if (nextSport) {
            setYear(nextSport.year);
            setMonth(nextSport.year === currentYear ? currentMonth : 1);
          }
        }}
        sports={sports}
        selectedSportId={sport.id}
      />
      <View style={styles.monthRow}>
        <Button
          disabled={!canGoPrevious}
          onPress={() => shiftMonth(-1)}
          title={t('report.previous')}
          variant="secondary"
        />
        <Text style={styles.monthLabel}>
          {t(`months.${getMonthKey(month)}`)} {year}
        </Text>
        <Button
          disabled={!canGoNext}
          onPress={() => shiftMonth(1)}
          title={t('report.next')}
          variant="secondary"
        />
      </View>
      <Card style={styles.preview}>
        <Text style={styles.previewTitle}>{t('report.preview')}</Text>
        <Text style={styles.message}>{message}</Text>
      </Card>
      <Button
        onPress={() => {
          Share.share({ message }).catch(() => undefined);
        }}
        title={t('report.share')}
      />
    </Screen>
  );
};

const styles = StyleSheet.create({
  title: {
    color: theme.colors.text,
    fontSize: 28,
    fontWeight: '700',
    marginBottom: theme.spacing.lg,
  },
  label: {
    color: theme.colors.text,
    fontWeight: '600',
  },
  monthRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: theme.spacing.sm,
    marginVertical: theme.spacing.md,
  },
  monthLabel: {
    color: theme.colors.text,
    fontSize: 18,
    fontWeight: '700',
  },
  preview: {
    marginBottom: theme.spacing.lg,
  },
  previewTitle: {
    color: theme.colors.muted,
    fontSize: 14,
    marginBottom: theme.spacing.sm,
  },
  message: {
    color: theme.colors.text,
    fontSize: 18,
    lineHeight: 28,
  },
});
