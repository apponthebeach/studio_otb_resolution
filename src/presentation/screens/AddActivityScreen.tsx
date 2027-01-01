import React, { useState } from 'react';
import { StyleSheet, Text } from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { useTranslation } from 'react-i18next';
import { toISODate } from '../../domain/utils/date';
import { container } from '../../infrastructure/di/Container';
import { Button } from '../components/Button';
import { Screen } from '../components/Screen';
import { SportSelector } from '../components/SportSelector';
import { TextField } from '../components/TextField';
import { RootStackParamList } from '../navigation/types';
import { useAppState } from '../state/AppStateContext';
import { theme } from '../theme/theme';
import { getErrorMessage } from '../utils/format';

type Props = NativeStackScreenProps<RootStackParamList, 'AddActivity'>;

export const AddActivityScreen = ({ navigation, route }: Props) => {
  const { t } = useTranslation();
  const { sports, selectedSportId, recordActivity, selectSport } =
    useAppState();
  const [sportId, setSportId] = useState(
    route.params?.sportId ?? selectedSportId ?? sports[0]?.id ?? '',
  );
  const [date, setDate] = useState(toISODate(container.clock.now()));
  const [distance, setDistance] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [isSaving, setIsSaving] = useState(false);
  const sport = sports.find(item => item.id === sportId);
  const hasDistanceGoal = sport?.goals.some(goal => goal.unit === 'km');

  const submit = async () => {
    setError(null);
    setIsSaving(true);
    try {
      const distanceKm = distance.trim()
        ? Number(distance.trim().replace(',', '.'))
        : undefined;
      await recordActivity({ sportId, date, distanceKm });
      navigation.goBack();
    } catch (submitError) {
      setError(getErrorMessage(submitError, t));
    } finally {
      setIsSaving(false);
    }
  };

  if (!sport) {
    return (
      <Screen>
        <Text style={styles.error}>{t('errors.sportNotFound')}</Text>
      </Screen>
    );
  }

  return (
    <Screen>
      <Text style={styles.title}>{t('activity.title')}</Text>
      <Text style={styles.label}>{t('activity.sport')}</Text>
      <SportSelector
        onSelect={id => {
          setSportId(id);
          selectSport(id);
        }}
        sports={sports}
        selectedSportId={sportId}
      />
      <TextField
        autoCapitalize="none"
        label={t('activity.date')}
        onChangeText={setDate}
        placeholder={t('activity.datePlaceholder')}
        value={date}
      />
      <TextField
        keyboardType="numeric"
        label={
          hasDistanceGoal
            ? t('activity.distance')
            : t('activity.distanceOptional')
        }
        onChangeText={setDistance}
        placeholder="0"
        value={distance}
      />
      {error ? <Text style={styles.error}>{error}</Text> : null}
      <Button disabled={isSaving} onPress={submit} title={t('activity.save')} />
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
  error: {
    color: theme.colors.danger,
    marginBottom: theme.spacing.md,
  },
});
