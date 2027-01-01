import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { useTranslation } from 'react-i18next';
import { Button } from '../components/Button';
import { Card } from '../components/Card';
import { Screen } from '../components/Screen';
import { RootStackParamList } from '../navigation/types';
import { useAppState } from '../state/AppStateContext';
import { theme } from '../theme/theme';

type Props = NativeStackScreenProps<RootStackParamList, 'Sports'>;

export const SportsScreen = ({ navigation }: Props) => {
  const { t } = useTranslation();
  const { sports, activities, selectSport } = useAppState();

  return (
    <Screen>
      <View style={styles.header}>
        <Text style={styles.title}>{t('sports.title')}</Text>
        <Button
          onPress={() => navigation.navigate('AddSport')}
          title={t('sports.add')}
        />
      </View>
      {sports.length === 0 ? (
        <Text style={styles.empty}>{t('sports.empty')}</Text>
      ) : (
        sports.map(sport => {
          const goals = sport.goals
            .map(goal =>
              goal.unit === 'outings'
                ? t('sports.outingsGoal', { count: goal.target })
                : t('sports.distanceGoal', { count: goal.target }),
            )
            .join(' · ');
          const count = activities.filter(
            activity => activity.sportId === sport.id,
          ).length;
          return (
            <Card key={sport.id} style={styles.card}>
              <Text style={styles.name}>{sport.name}</Text>
              <Text style={styles.meta}>{sport.year}</Text>
              <Text style={styles.goals}>{goals}</Text>
              <Text style={styles.meta}>
                {t('sports.activitiesCount', { count })}
              </Text>
              <Button
                onPress={() => {
                  selectSport(sport.id);
                  navigation.navigate('Dashboard');
                }}
                title={t('sports.select')}
                variant="text"
              />
            </Card>
          );
        })
      )}
    </Screen>
  );
};

const styles = StyleSheet.create({
  header: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: theme.spacing.md,
    marginBottom: theme.spacing.lg,
  },
  title: {
    color: theme.colors.text,
    fontSize: 28,
    fontWeight: '700',
  },
  empty: {
    color: theme.colors.muted,
  },
  card: {
    marginBottom: theme.spacing.md,
  },
  name: {
    color: theme.colors.text,
    fontSize: 20,
    fontWeight: '700',
  },
  meta: {
    color: theme.colors.muted,
    marginTop: theme.spacing.xs,
  },
  goals: {
    color: theme.colors.primary,
    marginTop: theme.spacing.sm,
  },
});
