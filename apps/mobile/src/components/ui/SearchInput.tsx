import React from "react";
import { StyleSheet, TextInput, View } from "react-native";
import { Search } from "lucide-react-native";
import { useTheme } from "./ThemeProvider";

export function SearchInput({ value, onChangeText, placeholder = 'Pesquisar...' }: {
  value: string, onChangeText: (v: string) => void; placeholder?: string;
}) {
  const t = useTheme();
  return (
    <View style={[styles.wrap, { backgroundColor: t.colors.surface, borderColor: t.colors.border }]}>
      <Search size={18} color={t.colors.textMuted} />
      <TextInput
        value={value}
        onChangeText={onChangeText}
        placeholder={placeholder}
        placeholderTextColor={t.colors.textMuted}
        style={{ flex: 1, marginLeft: 8, color: t.colors.text, fontSize: 14, fontFamily: t.typography.fontFamily.base }}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: { flexDirection: 'row', alignItems: 'center', borderWidth: 1, borderRadius: 12, paddingHorizontal: 12, height: 44},
})
