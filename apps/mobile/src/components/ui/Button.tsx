import React from "react";
import { ActivityIndicator, Pressable, StyleSheet, Text, View, type StyleProp, type ViewStyle } from "react-native";
import { useTheme } from "./ThemeProvider";

type Variant = 'primary' | 'secondary' | 'ghost' | 'danger';
type Size = 'sm' | 'md' | 'lg';

interface Props {
  title: string;
  onPress?: () => void;
  variant?: Variant;
  size?: Size;
  loading?: boolean;
  disabled?: boolean;
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
  fullWidth?: boolean;
  style?: StyleProp<ViewStyle>;
}

export function Button({
  title, onPress, variant = 'primary', size = 'md',
  loading, disabled, leftIcon, rightIcon, fullWidth, style,
}: Props) {
  const t = useTheme();
  const heights = { sm: 40, md: 48, lg: 56 } as const;
  const fontSizes = {
    sm: t.typography.fontSize.sm,
    md: t.typography.fontSize.md,
    lg: t.typography.fontSize.lg,
  } as const;

  const bg = variant === 'primary' ? t.colors.primary
    : variant === 'secondary' ? t.colors.primaryDark
      : variant === 'danger' ? t.colors.error
        : 'transparent';
  const fg = variant === 'ghost' ? t.colors.primary : '#FFFFFF';

  return (
    <Pressable
      onPress={onPress}
      disabled={disabled || loading}
      style={({ pressed }) => [
        styles.base,
        {
          height: heights[size],
          backgroundColor: bg,
          opacity: disabled ? 0.5 : pressed ? 0.85 : 1,
          width: fullWidth ? '100%' : undefined,
          borderWidth: variant === 'ghost' ? 1 : 0,
          borderColor: variant === 'ghost' ? t.colors.primary : 'transparent',
        },
        style,
      ]}
    >
      {loading ? (
        <ActivityIndicator color={fg} />
      ) : (
        <View style={styles.row}>
          {leftIcon}
          <Text style={{ color: fg, fontFamily: t.typography.fontFamily.semibold, fontSize: fontSizes[size] }}>
            {title}
          </Text>
          {rightIcon}
        </View>
      )}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  base: { borderRadius: 12, alignItems: 'center', justifyContent: 'center', paddingHorizontal: 16 },
  row: { flexDirection: 'row', alignItems: 'center', gap: 8 },
});
