import React from "react";
import { StyleSheet, View, Text, ScrollView, StatusBar } from "react-native";
import { useColorScheme } from "react-native";
import { Provider as PaperProvider } from "@react-paper/core";
import { useToken } from "./design-system";
import { ThemeProvider as TailwindThemeProvider } from "react-native-tailwind";

// Import design tokens
import { colors, typography, spacing, radius, shadows } from "./design-system";

const App: React.FC = () => {
  const colorScheme = useColorScheme();
  const theme = colorScheme === "dark" ? "dark" : "light";

  return (
    <StatusBar barStyle={colorScheme === "dark" ? "light-content" : "dark-content"} />
    <PaperProvider theme={theme}>
      <View style={styles.container}>
        <Text style={styles.headerText}>DefesaERP Mobile</Text>
        <Text style={styles.subText}>Sistema de Gestão da Defesa Civil</Text>
        {/* TODO: Add navigation and screens */}
      </View>
    </PaperProvider>
  );
};

export default App;

// =========================
// STYLES - using design tokens
// =========================

const styles = StyleSheet.create({
  // Container
  container: {
    flex: 1,
    backgroundColor: colors.background.default,
    padding: spacing.md,
  },

  // Header
  headerText: {
    fontSize: typography.fontSize.xl,
    fontWeight: typography.fontWeight.bold,
    color: colors.zinc[900],
    marginBottom: spacing.sm,
    fontFamily: typography.fontFamily.baseRN,
  },

  subText: {
    fontSize: typography.fontSize.sm,
    color: colors.zinc[600],
    marginBottom: spacing.lg,
    fontFamily: typography.fontFamily.baseRN,
  },

  // Card style (using design tokens)
  card: {
    backgroundColor: colors.background.paper,
    borderRadius: radius.md,
    padding: spacing.lg,
    marginBottom: spacing.md,
    ...shadows.md,
  },

  // Button style (gradient primary)
  primaryButton: {
    backgroundColor: colors.primary[500],
    borderRadius: radius.lg,
    paddingVertical: spacing.md,
    paddingHorizontal: spacing.xl,
    alignItems: "center",
    justifyContent: "center",
    marginVertical: spacing.sm,
    ...shadows.sm,
  },

  primaryButtonText: {
    color: colors.zinc[50],
    fontSize: typography.fontSize.md,
    fontWeight: typography.fontWeight.semibold,
    fontFamily: typography.fontFamily.baseRN,
  },

  // Input style
  input: {
    backgroundColor: colors.zinc[100],
    borderColor: colors.border,
    borderWidth: 1,
    borderRadius: radius.sm,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    color: colors.zinc[900],
    fontSize: typography.fontSize.md,
    marginVertical: spacing.xs,
  },

  // Status badge
  badge: {
    borderRadius: radius.full,
    paddingHorizontal: spacing.sm,
    paddingVertical: spacing.xs,
    fontSize: typography.fontSize.sm,
    fontWeight: typography.fontWeight.semibold,
  },

  badgeSuccess: {
    backgroundColor: colors.success[100],
    color: colors.success[600],
  },

  badgeError: {
    backgroundColor: colors.error[100],
    color: colors.error[600],
  },

  // List item
  listItem: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    padding: spacing.md,
    borderBottomWidth: 1,
    borderBottomColor: colors.divider,
  },
})
