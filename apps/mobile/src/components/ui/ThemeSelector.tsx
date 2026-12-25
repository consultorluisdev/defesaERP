import React from 'react';
import { Pressable, Text, View } from 'react-native';
import { Moon, Monitor, Sun } from 'lucide-react-native';
import { useTheme } from './ThemeProvider';
import { useThemeStore } from '../../store/themeStore';
import type { ThemeMode } from '../../design-system/theme';

const OPTIONS: { key: ThemeMode; label: string; icon: React.ComponentType<{ size?: number; color?: string }> }[] = [
  { key: 'light', label: 'Claro', icon: Sun },
  { key: 'dark', label: 'Escuro', icon: Moon },
  { key: 'system', label: 'Sistema', icon: Monitor },
];

export function ThemeSelector() {
  const t = useTheme();
  const { mode, setMode } = useThemeStore();
  return (
    <View style={{ flexDirection: 'row', gap: 8 }}>
      {OPTIONS.map(({ key, label, icon: Icon }) => {
        const active = mode === key;
        return (
          <Pressable
            key={key}
            onPress={() => setMode(key)}
            style={{
              flex: 1, alignItems: 'center', paddingVertical: 12, borderRadius: 12,
              backgroundColor: active ? t.colors.primary : t.colors.surface,
              borderWidth: 1, borderColor: active ? t.colors.primary : t.colors.border,
            }}
          >
            <Icon size={18} color={active ? '#fff' : t.colors.text} />
            <Text style={{ marginTop: 4, color: active ? '#fff' : t.colors.text, fontSize: 12, fontFamily: t.typography.fontFamily.semibold }}>{label}</Text>
          </Pressable>
        );
      })}
    </View>
  );
}
