import React from "react";
import { Pressable, StyleSheet, Text, View } from "react-native";
import { AlertCircle, Inbox } from "lucide-react-native";
import { useTheme } from "./ThemeProvider";

export function EmptyState({ title, message }: { title: string; message?: string }) {
  const t = useTheme();
  return (
    <View style={styles.wrap}>
      <Inbox size={48} color={t.colors.textMuted} />
      <Text style={{ color: t.colors.text, fontFamily: t.typography.fontFamily.bold, fontSize: 16, marginTop: 12 }}>{title}</Text>
      {message ? (
        <Text style={{ color: t.colors.textMuted, textAlign: 'center', marginTop: 6, fontFamily: t.typography.fontFamily.base }}>{message}</Text>
      ) : null}
    </View>
  );
}

export function ErrorState({ title, message, onRetry }: {
  title: string;
  message?: string;
  onRetry?: () => void;
}) {
  const t = useTheme();
  return (
    <View style={styles.wrap}>
      <AlertCircle size={48} color={t.colors.error} />
      <Text style={{ color: t.colors.text, fontFamily: t.typography.fontFamily.bold, fontSize: 16, marginTop: 12 }}>{title}</Text>
      {message ? (
        <Text style={{ color: t.colors.textMuted, textAlign: 'center', marginTop: 6, fontFamily: t.typography.fontFamily.base }}>{message}</Text>
      ) : null}
      {onRetry ? (
        <Pressable onPress={onRetry} style={[styles.retry, { borderColor: t.colors.primary }]}>
          <Text style={{ color: t.colors.primary, fontFamily: t.typography.fontFamily.bold }}>
            Tentar novamente
          </Text>
        </Pressable>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: { alignItems: 'center', justifyContent: 'center', padding: 32 },
  retry: { marginTop: 16, paddingHorizontal: 20, paddingVertical: 10, borderRadius: 12, borderWidth: 1 },
});
