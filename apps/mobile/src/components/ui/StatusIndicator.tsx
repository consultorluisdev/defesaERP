import React from "react";
import { View, Text } from "react-native";
import { useTheme } from "./ThemeProvider";

export function StatusIndicator({ label, color }: { label: string; color?: string }) {
  const t = useTheme();
  return (
    <View style={{ flexDirection: 'row', alignItems: 'center', gap: 6 }}>
      <View style={{ width: 8, height: 8, borderRadius: 4, backgroundColor: color ?? t.colors.primary }} />
      <Text style={{ color: t.colors.text, fontSize: 13, fontFamily: t.typography.fontFamily.semibold }}>{label}</Text>
    </View>
  );
}
