import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { AlertTriangle, Droplets, MapPin, Stethoscope } from 'lucide-react-native';
import { useTheme } from './ui/ThemeProvider';
import { Badge } from './ui/Badge';
import type { InspectionItem, InspectionPriority } from '../data/demo';

type Tone = 'error' | 'success' | 'warning';

export const PRIORITY_META: Record<InspectionPriority, {
  bg: string;
  tone: Tone;
  icon: React.ComponentType<{ size?: number; color?: string }>;
}> = {
  URGENTE: { bg: '#EF4444', tone: 'error', icon: AlertTriangle },
  ALAGAMENTO: { bg: '#22C55E', tone: 'success', icon: Droplets },
  DOENÇA: { bg: '#F59E0B', tone: 'warning', icon: Stethoscope },
};

export function InspectionCard({
  item,
  onPress,
}: {
  item: InspectionItem;
  onPress?: () => void;
}) {
  const t = useTheme();
  const { bg, tone, icon: Icon } = PRIORITY_META[item.priority];

  return (
    <Pressable
      onPress={onPress}
      disabled={!onPress}
      accessibilityRole={onPress ? 'button' : undefined}
      style={({ pressed }) => [
        styles.card,
        {
          backgroundColor: t.colors.card,
          borderColor: t.colors.border,
          opacity: pressed ? 0.85 : 1,
        },
      ]}
    >
      <View style={[styles.iconBox, { backgroundColor: bg }]}>
        <Icon size={18} color="#fff" />
      </View>
      <View style={{ flex: 1, marginLeft: 12 }}>
        <Badge label={item.priority} tone={tone} />
        <Text style={{ color: t.colors.text, fontFamily: t.typography.fontFamily.bold, marginTop: 6 }}>
          {item.title}
        </Text>
        <View style={{ flexDirection: 'row', alignItems: 'center', marginTop: 4 }}>
          <MapPin size={13} color={t.colors.textMuted} />
          <Text
            style={{
              color: t.colors.textMuted,
              fontSize: 12,
              marginLeft: 4,
              flex: 1,
              fontFamily: t.typography.fontFamily.base,
            }}
          >
            {item.address}
          </Text>
        </View>
      </View>
      <Text style={{ color: t.colors.textMuted, fontSize: 12, fontFamily: t.typography.fontFamily.bold }}>
        {item.time}
      </Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    borderWidth: 1,
    borderRadius: 14,
    padding: 12,
  },
  iconBox: {
    width: 36,
    height: 36,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
