import React from 'react';
import { StyleSheet, Text } from 'react-native';
import { useTranslation } from 'react-i18next';
import { Card } from '../components/Card';
import { LanguageSelector } from '../components/LanguageSelector';
import { Screen } from '../components/Screen';
import { theme } from '../theme/theme';

export const SettingsScreen = () => {
  const { t } = useTranslation();

  return (
    <Screen>
      <Text style={styles.title}>{t('settings.title')}</Text>
      <Card style={styles.card}>
        <Text style={styles.cardTitle}>{t('settings.language')}</Text>
        <Text style={styles.description}>
          {t('settings.languageDescription')}
        </Text>
        <LanguageSelector />
      </Card>
      <Card style={styles.card}>
        <Text style={styles.cardTitle}>{t('settings.dataTitle')}</Text>
        <Text style={styles.description}>{t('settings.dataDescription')}</Text>
      </Card>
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
  card: {
    marginBottom: theme.spacing.md,
    gap: theme.spacing.sm,
  },
  cardTitle: {
    color: theme.colors.text,
    fontSize: 18,
    fontWeight: '700',
  },
  description: {
    color: theme.colors.muted,
    lineHeight: 22,
  },
});
