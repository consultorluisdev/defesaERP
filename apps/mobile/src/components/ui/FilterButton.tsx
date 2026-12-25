import React from "react";
import { Pressable, Text, View } from "react-native";
import { SlidersHorizontal } from "lucide-react-native";
import { useTheme } from "./ThemeProvider";

export function FilterButton({ label = 'Filtros', onPress, active }: { label?: string; onPress?: () => void; active?: boolean }) {
  const t = useTheme();
  return (
    <Pressable
      onPress={onPress}
      style={{
        flexDirection: 'row', alignItems: 'center', gap: 6,
        paddingHorizontal: 12, height: 44, borderRadius: 12,
        backgroundColor: active ? t.colors.primary : t.colors.surface,
        borderWidth: 1, borderColor: active ? t.colors.primary : t.colors.border,
      }}
    >
      <SlidersHorizontal size={16} color={active ? '#fff' : t.colors.text} />
      <Text style={{ color: active ? '#fff' : t.colors.text, fontFamily: t.typography.fontFamily.semibold, fontSize: 13 }}>{ label }</Text>
    </Pressable>
  )
}
