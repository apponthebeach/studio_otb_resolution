import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { useTranslation } from 'react-i18next';
import { container } from '../../infrastructure/di/Container';
import { LanguageSelector } from '../components/LanguageSelector';
import { Screen } from '../components/Screen';
import { SportForm } from '../components/SportForm';
import { useAppState } from '../state/AppStateContext';
import { theme } from '../theme/theme';

export const OnboardingScreen = () => {
  const { t } = useTranslation();
  const { addSport } = useAppState();
  const year = container.clock.now().getFullYear();

  return (
    <Screen>
      <View style={styles.header}>
        <Text style={styles.appName}>{t('appName')}</Text>
        <LanguageSelector />
      </View>
      <Text style={styles.title}>{t('onboarding.title')}</Text>
      <Text style={styles.subtitle}>{t('onboarding.subtitle', { year })}</Text>
      <SportForm
        onSubmit={async input => {
          await addSport(input);
        }}
        submitLabel={t('onboarding.start')}
      />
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
    marginBottom: theme.spacing.xl,
  },
  appName: {
    color: theme.colors.primary,
    fontSize: 18,
    fontWeight: '700',
  },
  title: {
    color: theme.colors.text,
    fontSize: 32,
    fontWeight: '700',
    marginBottom: theme.spacing.sm,
  },
  subtitle: {
    color: theme.colors.muted,
    fontSize: 16,
    lineHeight: 24,
    marginBottom: theme.spacing.lg,
  },
});
