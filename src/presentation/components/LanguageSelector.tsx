import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { useTranslation } from 'react-i18next';
import { changeLanguage, Language } from '../../infrastructure/i18n';
import { theme } from '../theme/theme';

export const LanguageSelector = () => {
  const { t, i18n } = useTranslation();
  const current: Language = i18n.language.startsWith('fr') ? 'fr' : 'en';

  return (
    <View style={styles.container} accessibilityLabel={t('languages.title')}>
      {(['fr', 'en'] as Language[]).map(language => (
        <Pressable
          accessibilityRole="button"
          key={language}
          onPress={() => changeLanguage(language)}
          style={[styles.option, current === language && styles.selected]}
        >
          <Text
            style={[styles.label, current === language && styles.selectedLabel]}
          >
            {t(`languages.${language}`)}
          </Text>
        </Pressable>
      ))}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    gap: theme.spacing.sm,
  },
  option: {
    borderColor: theme.colors.border,
    borderRadius: theme.radius,
    borderWidth: 1,
    paddingHorizontal: theme.spacing.md,
    paddingVertical: theme.spacing.sm,
  },
  selected: {
    backgroundColor: theme.colors.primary,
    borderColor: theme.colors.primary,
  },
  label: {
    color: theme.colors.text,
    fontWeight: '600',
  },
  selectedLabel: {
    color: '#FFFFFF',
  },
});
