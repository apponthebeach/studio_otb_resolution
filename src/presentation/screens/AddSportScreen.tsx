import React from 'react';
import { StyleSheet, Text } from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { useTranslation } from 'react-i18next';
import { Screen } from '../components/Screen';
import { SportForm } from '../components/SportForm';
import { RootStackParamList } from '../navigation/types';
import { useAppState } from '../state/AppStateContext';
import { theme } from '../theme/theme';

type Props = NativeStackScreenProps<RootStackParamList, 'AddSport'>;

export const AddSportScreen = ({ navigation }: Props) => {
  const { t } = useTranslation();
  const { addSport } = useAppState();

  return (
    <Screen>
      <Text style={styles.title}>{t('onboarding.addTitle')}</Text>
      <Text style={styles.subtitle}>{t('onboarding.addSubtitle')}</Text>
      <SportForm
        onSubmit={async input => {
          await addSport(input);
          navigation.goBack();
        }}
        submitLabel={t('onboarding.add')}
      />
    </Screen>
  );
};

const styles = StyleSheet.create({
  title: {
    color: theme.colors.text,
    fontSize: 28,
    fontWeight: '700',
    marginBottom: theme.spacing.sm,
  },
  subtitle: {
    color: theme.colors.muted,
    fontSize: 16,
    marginBottom: theme.spacing.lg,
  },
});
