import React, { useMemo } from 'react';
import { StyleSheet, Text, useWindowDimensions, View } from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { useTranslation } from 'react-i18next';
import { ProgressCalculator } from '../../domain/services/ProgressCalculator';
import { container } from '../../infrastructure/di/Container';
import { Button } from '../components/Button';
import { Card } from '../components/Card';
import { GoalProgress } from '../components/GoalProgress';
import { Screen } from '../components/Screen';
import { SportSelector } from '../components/SportSelector';
import { RootStackParamList } from '../navigation/types';
import { useAppState } from '../state/AppStateContext';
import { theme } from '../theme/theme';
import { formatActivityDate, formatNumber } from '../utils/format';

type Props = NativeStackScreenProps<RootStackParamList, 'Dashboard'>;

export const DashboardScreen = ({ navigation }: Props) => {
  const { t, i18n } = useTranslation();
  const { width } = useWindowDimensions();
  const { sports, activities, selectedSport, selectedSportId, selectSport } =
    useAppState();
  const isWide = width >= 700;
  const dashboard = useMemo(
    () =>
      selectedSport
        ? ProgressCalculator.calculate(
            selectedSport,
            activities,
            container.clock.now(),
          )
        : null,
    [selectedSport, activities],
  );

  if (!selectedSport || !selectedSportId || !dashboard) {
    return null;
  }

  const language = i18n.language;
  const format = (value: number) => formatNumber(value, language);

  return (
    <Screen>
      <View style={styles.header}>
        <View style={styles.headerText}>
          <Text style={styles.title}>{t('dashboard.title')}</Text>
          <Text style={styles.subtitle}>
            {selectedSport.name} · {dashboard.year}
          </Text>
        </View>
        <Button
          onPress={() => navigation.navigate('Settings')}
          title={t('dashboard.settings')}
          variant="text"
        />
      </View>
      <Text style={styles.label}>{t('dashboard.selectSport')}</Text>
      <SportSelector
        onSelect={selectSport}
        sports={sports}
        selectedSportId={selectedSportId}
      />
      <View style={styles.navigationRow}>
        <Button
          onPress={() => navigation.navigate('Sports')}
          title={t('dashboard.sports')}
          variant="secondary"
        />
        <Button
          onPress={() =>
            navigation.navigate('MonthlyReport', {
              sportId: selectedSport.id,
            })
          }
          title={t('dashboard.report')}
          variant="secondary"
        />
      </View>
      <View style={isWide ? styles.columns : styles.stack}>
        <View style={isWide ? styles.column : undefined}>
          <Card>
            <Text style={styles.cardTitle}>
              {t('dashboard.yearlyProgress', { year: dashboard.year })}
            </Text>
            <Text style={styles.days}>
              {t('dashboard.daysRemaining', {
                count: dashboard.daysRemaining,
              })}
            </Text>
            {dashboard.goals.map(goal => (
              <GoalProgress goal={goal} key={goal.unit} language={language} />
            ))}
            <Text style={styles.meta}>
              {t('dashboard.totalDistance', {
                value: format(dashboard.distanceKm),
              })}
            </Text>
            <Text style={styles.meta}>
              {t('dashboard.average', {
                value: format(dashboard.averageKmPerOuting),
              })}
            </Text>
            {dashboard.requiredAverageKmPerOuting !== undefined ? (
              <Text style={styles.meta}>
                {t('dashboard.requiredAverage', {
                  value: format(dashboard.requiredAverageKmPerOuting),
                })}
              </Text>
            ) : null}
            <Button
              onPress={() =>
                navigation.navigate('AddActivity', {
                  sportId: selectedSport.id,
                })
              }
              style={styles.addButton}
              title={t('dashboard.addActivity')}
            />
          </Card>
        </View>
        <View style={isWide ? styles.column : undefined}>
          <Card>
            <Text style={styles.cardTitle}>{t('dashboard.recent')}</Text>
            {dashboard.recentActivities.length === 0 ? (
              <Text style={styles.empty}>{t('dashboard.noActivities')}</Text>
            ) : (
              dashboard.recentActivities.map(activity => (
                <View key={activity.id} style={styles.activityRow}>
                  <Text style={styles.activityDate}>
                    {formatActivityDate(activity.date, t)}
                  </Text>
                  {activity.distanceKm !== undefined ? (
                    <Text style={styles.activityDistance}>
                      {format(activity.distanceKm)} km
                    </Text>
                  ) : null}
                </View>
              ))
            )}
          </Card>
        </View>
      </View>
    </Screen>
  );
};

const styles = StyleSheet.create({
  header: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: theme.spacing.sm,
  },
  headerText: {
    flexShrink: 1,
  },
  title: {
    color: theme.colors.text,
    fontSize: 28,
    fontWeight: '700',
  },
  subtitle: {
    color: theme.colors.muted,
    fontSize: 16,
    marginTop: theme.spacing.xs,
  },
  label: {
    color: theme.colors.text,
    fontWeight: '600',
    marginTop: theme.spacing.lg,
  },
  navigationRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: theme.spacing.sm,
    marginVertical: theme.spacing.md,
  },
  stack: {
    gap: theme.spacing.md,
  },
  columns: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: theme.spacing.md,
  },
  column: {
    flex: 1,
  },
  cardTitle: {
    color: theme.colors.text,
    fontSize: 20,
    fontWeight: '700',
    marginBottom: theme.spacing.sm,
  },
  days: {
    color: theme.colors.primary,
    fontSize: 24,
    fontWeight: '700',
    marginBottom: theme.spacing.lg,
  },
  meta: {
    color: theme.colors.muted,
    fontSize: 14,
    marginBottom: theme.spacing.xs,
  },
  addButton: {
    marginTop: theme.spacing.md,
  },
  empty: {
    color: theme.colors.muted,
    lineHeight: 22,
  },
  activityRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    gap: theme.spacing.sm,
    borderBottomColor: theme.colors.border,
    borderBottomWidth: 1,
    paddingVertical: theme.spacing.sm,
  },
  activityDate: {
    color: theme.colors.text,
  },
  activityDistance: {
    color: theme.colors.primary,
    fontWeight: '600',
  },
});
