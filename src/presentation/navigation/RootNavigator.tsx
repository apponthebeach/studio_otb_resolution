import React from 'react';
import { ActivityIndicator, StyleSheet, Text } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { useTranslation } from 'react-i18next';
import { Screen } from '../components/Screen';
import { AddActivityScreen } from '../screens/AddActivityScreen';
import { AddSportScreen } from '../screens/AddSportScreen';
import { DashboardScreen } from '../screens/DashboardScreen';
import { MonthlyReportScreen } from '../screens/MonthlyReportScreen';
import { OnboardingScreen } from '../screens/OnboardingScreen';
import { SettingsScreen } from '../screens/SettingsScreen';
import { SportsScreen } from '../screens/SportsScreen';
import { useAppState } from '../state/AppStateContext';
import { navigationTheme, theme } from '../theme/theme';
import { RootStackParamList } from './types';

const Stack = createNativeStackNavigator<RootStackParamList>();

export const RootNavigator = () => {
  const { t } = useTranslation();
  const { sports, isLoading } = useAppState();

  if (isLoading) {
    return (
      <Screen contentStyle={styles.loading}>
        <ActivityIndicator color={theme.colors.primary} size="large" />
        <Text style={styles.loadingText}>{t('common.loading')}</Text>
      </Screen>
    );
  }

  if (sports.length === 0) {
    return <OnboardingScreen />;
  }

  return (
    <NavigationContainer theme={navigationTheme}>
      <Stack.Navigator
        initialRouteName="Dashboard"
        screenOptions={{
          headerStyle: { backgroundColor: theme.colors.card },
          headerTintColor: theme.colors.text,
        }}
      >
        <Stack.Screen
          component={DashboardScreen}
          name="Dashboard"
          options={{ title: t('dashboard.title') }}
        />
        <Stack.Screen
          component={AddActivityScreen}
          name="AddActivity"
          options={{ title: t('activity.title') }}
        />
        <Stack.Screen
          component={SportsScreen}
          name="Sports"
          options={{ title: t('sports.title') }}
        />
        <Stack.Screen
          component={AddSportScreen}
          name="AddSport"
          options={{ title: t('onboarding.addTitle') }}
        />
        <Stack.Screen
          component={MonthlyReportScreen}
          name="MonthlyReport"
          options={{ title: t('report.title') }}
        />
        <Stack.Screen
          component={SettingsScreen}
          name="Settings"
          options={{ title: t('settings.title') }}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
};

const styles = StyleSheet.create({
  loading: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    gap: theme.spacing.md,
  },
  loadingText: {
    color: theme.colors.muted,
  },
});
