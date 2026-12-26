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
      accessibilityHint={config.description}
      style={styles.item}
    >
      <View
        style={[
          styles.iconContainer,
          { backgroundColor: `${color}18` },
        ]}
      >
        <Icon size={22} color={color} />
      </View>

      <Text
        numberOfLines={1}
        adjustsFontSizeToFit
        minimumFontScale={0.8}
        style={[
          styles.title,
          {
            color: t.colors.text,
            fontFamily: t.typography.fontFamily.semibold,
          },
        ]}
      >
        {config.label}
      </Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  item: {
    flex: 1,
    alignItems: 'center',
    gap: 6,
    paddingVertical: 4,
  },
  iconContainer: {
    width: 46,
    height: 46,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
  },
  title: {
    fontSize: 11,
    lineHeight: 15,
    textAlign: 'center',
  },
});
