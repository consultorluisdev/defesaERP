import { StatusBar } from "expo-status-bar";
import { StyleSheet, Text, View, useColorScheme } from "react-native";
import { SafeAreaProvider, SafeAreaView } from "react-native-safe-area-context";
import { colors, radius, spacing, typography } from "./design-system";

function PlaceholderScreen() {
  const isDark = useColorScheme() === "dark";
  const background = isDark ? colors.dark.background : colors.background.default;
  const surface = isDark ? colors.dark.paper : colors.background.paper;
  const text = isDark ? colors.slate[50] : colors.zinc[900];
  const textMuted = isDark ? colors.slate[300] : colors.zinc[600];

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: background }]}>
      <View style={[styles.card, { backgroundColor: surface }]}>
        <View style={styles.badge}>
          <Text style={styles.badgeText}>BASE PRONTA</Text>
        </View>
        <Text style={[styles.title, { color: text }]}>DefesaERP</Text>
        <Text style={[styles.subtitle, { color: textMuted }]}>
          App mobile rodando com Expo SDK 58. Próximo passo: construir as telas e
          integrar com a API.
        </Text>
      </View>
      <StatusBar style={isDark ? "light" : "dark"} />
    </SafeAreaView>
  );
}

export default function App() {
  return (
    <SafeAreaProvider>
      <PlaceholderScreen />
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    padding: spacing.lg,
  },
  card: {
    width: "100%",
    maxWidth: 420,
    borderRadius: radius.lg,
    padding: spacing.xl,
    gap: spacing.sm,
  },
  badge: {
    alignSelf: "flex-start",
    backgroundColor: colors.primary[500],
    borderRadius: radius.full,
    paddingHorizontal: spacing.sm,
    paddingVertical: spacing.xs,
    marginBottom: spacing.xs,
  },
  badgeText: {
    color: "#FFFFFF",
    fontSize: typography.fontSize.xs,
    fontWeight: typography.fontWeight.bold,
    letterSpacing: 0.5,
  },
  title: {
    fontSize: typography.fontSize["3xl"],
    fontWeight: typography.fontWeight.bold,
  },
  subtitle: {
    fontSize: typography.fontSize.md,
    lineHeight: 24,
  },
});
