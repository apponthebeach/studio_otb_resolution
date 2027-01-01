import AsyncStorage from '@react-native-async-storage/async-storage';
import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import { en } from './resources/en';
import { fr } from './resources/fr';

export type Language = 'fr' | 'en';

export const LANGUAGE_STORAGE_KEY = '@resolutions/language';

const getDeviceLanguage = (): Language => {
  try {
    const locale = Intl.DateTimeFormat().resolvedOptions().locale;
    return locale.toLowerCase().startsWith('fr') ? 'fr' : 'en';
  } catch {
    return 'fr';
  }
};

export const initializeI18n = async (): Promise<void> => {
  const stored = await AsyncStorage.getItem(LANGUAGE_STORAGE_KEY).catch(
    () => null,
  );
  const language: Language =
    stored === 'fr' || stored === 'en' ? stored : getDeviceLanguage();
  if (!i18n.isInitialized) {
    await i18n.use(initReactI18next).init({
      resources: { fr, en },
      lng: language,
      fallbackLng: 'fr',
      interpolation: { escapeValue: false },
      react: { useSuspense: false },
    });
    return;
  }
  if (i18n.language !== language) {
    await i18n.changeLanguage(language);
  }
};

export const changeLanguage = async (language: Language): Promise<void> => {
  await i18n.changeLanguage(language);
  await AsyncStorage.setItem(LANGUAGE_STORAGE_KEY, language).catch(
    () => undefined,
  );
};

export default i18n;
