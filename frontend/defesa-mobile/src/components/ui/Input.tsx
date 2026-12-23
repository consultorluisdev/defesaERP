import React, { forwardRef } from 'react';
import { StyleSheet, Text, TextInput, View, type TextInputProps } from 'react-native';
import { useTheme } from './ThemeProvider';

type TextInputRef = React.ComponentRef<typeof TextInput>;

interface Props extends TextInputProps {
  label?: string;
  error?: string;
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
}

export const Input = forwardRef<TextInputRef, Props>(function Input(
  { label, error, leftIcon, rightIcon, style, ...rest }, ref
) {
  const t = useTheme();
  return (
    <View style={styles.wrap}>
      {label ? (
        <Text style={{ color: t.colors.textMuted, fontFamily: t.typography.fontFamily.medium, fontSize: 13, marginBottom: 6 }}>
          {label}
        </Text>
      ) : null}
      <View
        style={[
          styles.field,
          {
            backgroundColor: t.mode === 'dark' ? t.colors.surface : t.colors.paper,
            borderColor: error ? t.colors.error : t.colors.border,
          },
        ]}
      >
        {leftIcon ? <View style={styles.icon}>{leftIcon}</View> : null}
        <TextInput
          ref={ref}
          placeholderTextColor={t.colors.textMuted}
          style={[
            styles.input,
            { color: t.colors.text, fontFamily: t.typography.fontFamily.base, fontSize: t.typography.fontSize.md },
            style,
          ]}
          {...rest}
        />
        {rightIcon ? <View style={styles.icon}>{rightIcon}</View> : null}
      </View>
      {error ? (
        <Text style={{ color: t.colors.error, fontSize: 12, marginTop: 4, fontFamily: t.typography.fontFamily.base }}>
          {error}
        </Text>
      ) : null}
    </View>
  );
});

const styles = StyleSheet.create({
  wrap: { width: '100%' },
  field: {
    flexDirection: 'row', alignItems: 'center',
    borderWidth: 1, borderRadius: 12, paddingHorizontal: 12, minHeight: 52,
  },
  input: { flex: 1, paddingVertical: 12 },
  icon: { marginRight: 8 },
});
