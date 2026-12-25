import React from 'react';
import { ActivityIndicator, View } from 'react-native';
import { useTheme } from './ThemeProvider';

export function Loading() {
  const t = useTheme();
  return (
    <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center', backgroundColor: t.colors.background }}>
      <ActivityIndicator color={t.colors.primary} size="large" />
    </View>
  );
}
