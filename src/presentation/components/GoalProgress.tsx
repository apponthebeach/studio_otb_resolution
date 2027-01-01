import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { useTranslation } from 'react-i18next';
import { GoalProgress as GoalProgressData } from '../../domain/services/ProgressCalculator';
import { formatNumber } from '../utils/format';
import { theme } from '../theme/theme';

interface GoalProgressProps {
  goal: GoalProgressData;
  language: string;
}

export const GoalProgress = ({ goal, language }: GoalProgressProps) => {
  const { t } = useTranslation();
  const label =
    goal.unit === 'outings' ? t('dashboard.outings') : t('dashboard.distance');
  const unit = goal.unit === 'km' ? ' km' : '';
  const percentage = Math.round(goal.ratio * 100);

  return (
    <View style={styles.container}>
      <View style={styles.row}>
        <Text style={styles.label}>{label}</Text>
        <Text style={styles.value}>
          {t('dashboard.completed', {
            completed: formatNumber(goal.completed, language),
            target: formatNumber(goal.target, language),
          })}
          {unit}
        </Text>
      </View>
      <View style={styles.track}>
        <View style={[styles.fill, { width: `${percentage}%` }]} />
      </View>
      <Text style={styles.remaining}>
        {goal.remaining === 0
          ? t('dashboard.goalReached')
          : t('dashboard.remaining', {
              value: `${formatNumber(goal.remaining, language)}${unit}`,
            })}
      </Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    marginBottom: theme.spacing.md,
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: theme.spacing.sm,
    marginBottom: theme.spacing.xs,
  },
  label: {
    color: theme.colors.text,
    fontWeight: '600',
  },
  value: {
    color: theme.colors.muted,
  },
  track: {
    height: 8,
    borderRadius: 999,
    backgroundColor: theme.colors.border,
    overflow: 'hidden',
  },
  fill: {
    height: '100%',
    backgroundColor: theme.colors.primary,
  },
  remaining: {
    color: theme.colors.muted,
    fontSize: 13,
    marginTop: theme.spacing.xs,
  },
});
