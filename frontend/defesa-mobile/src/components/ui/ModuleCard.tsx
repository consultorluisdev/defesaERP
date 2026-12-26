import React from 'react';
import {
  Pressable,
  StyleSheet,
  Text,
  View,
} from 'react-native';

import { useTheme } from './ThemeProvider';
import { MODULE_ICONS, type ModuleKey } from '../../design-system/icons';

interface ModuleCardProps {
  module: ModuleKey;
  onPress: () => void;
}

export function ModuleCard({
  module,
  onPress,
}: ModuleCardProps) {
  const t = useTheme();

  const config = MODULE_ICONS[module];
  const Icon = config.icon;
  const color = t.colors[config.colorKey];

  return (
    <Pressable
      onPress={onPress}
      accessibilityRole="button"
      accessibilityLabel={`Abrir módulo ${config.label}`}
      style={[
        styles.card,
        {
          backgroundColor: t.colors.card,
          borderColor: t.colors.border,
        },
      ]}
    >
      <View
        style={[
          styles.iconContainer,
          { backgroundColor: `${color}18` },
        ]}
      >
        <Icon size={24} color={color} />
      </View>

      <Text
        style={[
          styles.title,
          {
            color: t.colors.text,
            fontFamily: t.typography.fontFamily.bold,
          },
        ]}
      >
        {config.label}
      </Text>

      <Text
        style={[
          styles.description,
          {
            color: t.colors.textMuted,
            fontFamily: t.typography.fontFamily.medium,
          },
        ]}
      >
        {config.description}
      </Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    minHeight: 125,
    padding: 14,
    borderWidth: 1,
    borderRadius: 16,
    gap: 8,
  },
  iconContainer: {
    width: 42,
    height: 42,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  title: {
    fontSize: 14,
  },
  description: {
    fontSize: 11,
    lineHeight: 16,
  },
});
