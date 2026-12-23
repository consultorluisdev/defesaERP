import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Home, ClipboardList, Plus, Map as MapIcon, User } from 'lucide-react-native';
import { useTheme } from './ThemeProvider';

type TabKey = 'home' | 'inspections' | 'new' | 'map' | 'profile';
const TABS: { key: TabKey; label: string; icon: React.ComponentType<{ size?: number; color?: string }> }[] = [
  { key: 'home', label: 'Início', icon: Home },
  { key: 'inspections', label: 'Vistorias', icon: ClipboardList },
  { key: 'new', label: 'Nova', icon: Plus },
  { key: 'map', label: 'Mapa', icon: MapIcon },
  { key: 'profile', label: 'Perfil', icon: User },
];

export function BottomNavigation({ active, onChange }: { active: TabKey; onChange: (k: TabKey) => void }) {
  const t = useTheme();
  const insets = useSafeAreaInsets();
  return (
    <View style={[styles.bar, {
      backgroundColor: t.colors.surface,
      borderTopColor: t.colors.border,
      height: 68 + insets.bottom,
      paddingBottom: insets.bottom,
    }]}>
      {TABS.map(({ key, label, icon: Icon }) => {
        const isCentral = key === 'new';
        const isActive = key === active;
        if (isCentral) {
          return (
            <Pressable key={key} onPress={() => onChange(key)} style={styles.centerWrap}>
              <View style={[styles.centerBtn, { backgroundColor: t.colors.primary }]}>
                <Plus size={26} color="#FFFFFF" />
              </View>
            </Pressable>
          );
        }
        return (
          <Pressable key={key} onPress={() => onChange(key)} style={styles.tab}>
            <Icon size={22} color={isActive ? t.colors.primary : t.colors.textMuted} />
            <Text style={{ fontSize: 11, marginTop: 2, color: isActive ? t.colors.primary : t.colors.textMuted, fontFamily: isActive ? t.typography.fontFamily.bold : t.typography.fontFamily.medium }}>
              {label}
            </Text>
          </Pressable>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  bar: { flexDirection: 'row', height: 68, borderTopWidth: 1, alignItems: 'center', justifyContent: 'space-around', paddingHorizontal: 8 },
  tab: { alignItems: 'center', justifyContent: 'center', flex: 1, minHeight: 52 },
  centerWrap: { flex: 1, alignItems: 'center', justifyContent: 'center', marginTop: -18 },
  centerBtn: { width: 52, height: 52, borderRadius: 26, alignItems: 'center', justifyContent: 'center', elevation: 6 },
});
