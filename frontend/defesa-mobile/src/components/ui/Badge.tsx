import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { useTheme } from './ThemeProvider';

type Tone = 'primary' | 'success' | 'warning' | 'error' | 'info' | 'neutral';

export function Badge({ label, tone = 'neutral' }: { label: string; tone?: Tone }) {
  const t = useTheme();
  const map = {
    primary: { bg: t.colors.primary, fg: '#FFFFFF' },
    success: { bg: t.colors.success, fg: '#FFFFFF' },
    warning: { bg: t.colors.warning, fg: '#07172D' },
    error:   { bg: t.colors.error, fg: '#FFFFFF' },
    info:    { bg: t.colors.info, fg: '#FFFFFF' },
    neutral: { bg: t.colors.muted, fg: t.colors.textMuted },
  }[tone];

  return (
    <View style={[styles.badge, { backgroundColor: map.bg }]}>
      <Text style={{ color: map.fg, fontSize: 11, fontFamily: t.typography.fontFamily.bold, letterSpacing: 0.3 }}>
        {label.toUpperCase()}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  badge: { paddingHorizontal: 8, paddingVertical: 4, borderRadius: 6, alignSelf: 'flex-start' },
});
