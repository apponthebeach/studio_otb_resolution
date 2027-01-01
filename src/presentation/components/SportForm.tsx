import React, { useState } from 'react';
import { StyleSheet, Text } from 'react-native';
import { useTranslation } from 'react-i18next';
import { Goal, SportInput } from '../../domain/entities/Sport';
import { DomainError } from '../../domain/errors/DomainError';
import { theme } from '../theme/theme';
import { Button } from './Button';
import { TextField } from './TextField';

interface SportFormProps {
  submitLabel: string;
  onSubmit: (input: SportInput) => Promise<void>;
}

const parseTarget = (value: string): number =>
  Number(value.trim().replace(',', '.'));

export const SportForm = ({ submitLabel, onSubmit }: SportFormProps) => {
  const { t } = useTranslation();
  const [name, setName] = useState('');
  const [outings, setOutings] = useState('');
  const [distance, setDistance] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const submit = async () => {
    setError(null);
    if (!name.trim()) {
      setError(t('errors.sportNameRequired'));
      return;
    }
    const goals: Goal[] = [];
    if (outings.trim()) {
      goals.push({ unit: 'outings', target: parseTarget(outings) });
    }
    if (distance.trim()) {
      goals.push({ unit: 'km', target: parseTarget(distance) });
    }
    if (goals.length === 0) {
      setError(t('errors.atLeastOneGoal'));
      return;
    }
    if (
      goals.some(
        goal =>
          !Number.isFinite(goal.target) ||
          goal.target <= 0 ||
          (goal.unit === 'outings' && !Number.isInteger(goal.target)),
      )
    ) {
      setError(t('errors.invalidGoalTarget'));
      return;
    }
    setIsSubmitting(true);
    try {
      await onSubmit({ name, goals });
    } catch (submitError) {
      setError(
        submitError instanceof DomainError
          ? t(`errors.${submitError.code}`)
          : t('errors.generic'),
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <>
      <TextField
        label={t('onboarding.nameLabel')}
        onChangeText={setName}
        placeholder={t('onboarding.namePlaceholder')}
        value={name}
      />
      <TextField
        keyboardType="numeric"
        label={t('onboarding.outingsGoal')}
        onChangeText={setOutings}
        placeholder={t('onboarding.outingsPlaceholder')}
        value={outings}
      />
      <TextField
        keyboardType="numeric"
        label={t('onboarding.distanceGoal')}
        onChangeText={setDistance}
        placeholder={t('onboarding.distancePlaceholder')}
        value={distance}
      />
      <Text style={styles.helper}>{t('onboarding.goalHint')}</Text>
      {error ? <Text style={styles.error}>{error}</Text> : null}
      <Button disabled={isSubmitting} onPress={submit} title={submitLabel} />
    </>
  );
};

const styles = StyleSheet.create({
  helper: {
    color: theme.colors.muted,
    fontSize: 13,
    marginBottom: theme.spacing.md,
  },
  error: {
    color: theme.colors.danger,
    marginBottom: theme.spacing.md,
  },
});
