import React from 'react';
import { StatusBar } from 'expo-status-bar';
import { NavigationContainer, DarkTheme, DefaultTheme } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { ThemeProvider, useTheme } from '../components/ui/ThemeProvider';
import { LoginScreen } from '../screens/LoginScreen';
import { MainTabs } from './MainTabs';
import { InspectionDetailsScreen } from '../screens/InspectionDetailsScreen';
import { OccurrencesScreen } from '../screens/OccurrencesScreen';
import { AlertsScreen } from '../screens/AlertsScreen';
import { ReportsScreen } from '../screens/ReportsScreen';
import { ChecklistScreen } from '../screens/ChecklistScreen';
import { TeamScreen } from '../screens/TeamScreen';
import type { RootStackParamList } from './types';

const Stack = createNativeStackNavigator<RootStackParamList>();

function Inner() {
  const t = useTheme();
  return (
    <>
      <StatusBar style={t.mode === 'dark' ? 'light' : 'dark'} />
      <NavigationContainer theme={{
      ...(t.mode === 'dark' ? DarkTheme : DefaultTheme),
      colors: {
        ...(t.mode === 'dark' ? DarkTheme.colors : DefaultTheme.colors),
        primary: t.colors.primary,
        background: t.colors.background,
        card: t.colors.surface,
        text: t.colors.text,
        border: t.colors.border,
      },
    }}>
      <Stack.Navigator screenOptions={{ headerShown: false }} initialRouteName="Login">
        <Stack.Screen name="Login" component={LoginScreen} />
        <Stack.Screen name="Main" component={MainTabs} />
        <Stack.Screen name="InspectionDetails" component={InspectionDetailsScreen} />
        <Stack.Screen name="Occurrences" component={OccurrencesScreen} />
        <Stack.Screen name="Alerts" component={AlertsScreen} />
        <Stack.Screen name="Reports" component={ReportsScreen} />
        <Stack.Screen name="Checklist" component={ChecklistScreen} />
        <Stack.Screen name="Team" component={TeamScreen} />
      </Stack.Navigator>
    </NavigationContainer>
    </>
  );
}

export function RootNavigator() {
  return (
    <ThemeProvider>
      <Inner />
    </ThemeProvider>
  );
}
