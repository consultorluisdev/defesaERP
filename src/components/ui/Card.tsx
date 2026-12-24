import React from 'react';
import { StyleSheet, View, type ViewProps } from 'react-native';
import { useTheme } from './ThemeProvider';

export function Card({ style, children, ...rest }: ViewProps) {
  const t = useTheme();
  return (
    <View
      {...rest}
      style={[
        {
          backgroundColor: t.colors.card,
          borderRadius: 16,
          borderWidth: 1,
          borderColor: t.colors.border,
          padding: 16,
          ...t.shadows.sm,
        },
        style,
      ]}
    >
      {children}
    </View>
  );
}
