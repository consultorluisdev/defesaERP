import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { Bell } from 'lucide-react-native';
import { useTheme } from './ThemeProvider';

interface Props {
  title: string;
  subtitle?: string;
  showNotification?: boolean;
  onNotificationPress?: () => void;
  rightSlot?: React.ReactNode;
}

export function Header({ title, subtitle, showNotification, onNotificationPress, rightSlot }: Props) {
  const t = useTheme();
  return (
    <View style={styles.wrap}>
      <View>
        <Text style={{ color: t.colors.text, fontFamily: t.typography.fontFamily.bold, fontSize: 20 }}>
          {title}
        </Text>
        {subtitle ? (
          <Text style={{ color: t.colors.textMuted, fontSize: 13, marginTop: 2, fontFamily: t.typography.fontFamily.base }}>
            {subtitle}
          </Text>
        ) : null}
      </View>
      <View style={styles.right}>
        {showNotification ? (
          <Pressable
            style={[styles.iconBtn, { backgroundColor: t.colors.surface }]}
            onPress={onNotificationPress}
            accessibilityRole="button"
            accessibilityLabel="Notificações"
          >
            <Bell size={20} color={t.colors.text} />
            <View style={[styles.dot, { backgroundColor: t.colors.error }]} />
          </Pressable>
        ) : null}
        {rightSlot}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    paddingVertical: 12,
  },
  right: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  iconBtn: { width: 40, height: 40, borderRadius: 20, alignItems: 'center', justifyContent: 'center' },
  dot: { position: 'absolute', top: 8, right: 9, width: 8, height: 8, borderRadius: 4 },
});
