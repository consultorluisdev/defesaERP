import React from "react";
import { View, Text, ScrollView, StyleSheet } from "react-native";
import { Header } from "./Header";
import { colors, typography, spacing, radius, shadows } from "../design-system";

export const SampleScreen: React.FC = () => {
  return (
    <View style={styles.container}>
      <Header
        title="Tela de Amostra"
        onThemeToggle={() => console.log("toggle theme")}
        dark={false}
      />
      
      <ScrollView contentContainerStyle={styles.content}>
        <Text style={styles.sectionText">Design System Tokens</Text>
        
        {/* Colors */}
        <View style={styles.card}>
          <Text style={styles.tokenLabel">Cores Primárias</Text>
          <View style={colors.primary[500] ? { width: 30, height: 30, backgroundColor: colors.primary[500], borderRadius: radius.sm } : null} />
        </View>
        
        {/* Typography */}
        <View style={styles.card}>
          <Text style={styles.tokenLabel">Tipografia</Text>
          <Text style={{
            fontSize: typography.fontSize.md,
            color: colors.zinc[900],
            fontFamily: typography.fontFamily.baseRN,
          }}>Texto de exemplo</Text>
        </View>
        
        {/* Spacing */}
        <View style={styles.card}>
          <Text style={styles.tokenLabel}>Espaçamentos</Text>
          <View style={[{ width: 20, height: 20, margin: spacing.xs, backgroundColor: colors.zinc[300] }]} />
          <View style={[{ width: 30, height: 30, margin: spacing.md, backgroundColor: colors.zinc[300] }]} />
        </View>
        
        {/* Radius */}
        <View style={styles.card}>
          <Text style={styles.tokenLabel">Raio de Borda</Text>
          <View style={[{ width: 40, height: 20, margin: spacing.xs, borderRadius: radius.sm, backgroundColor: colors.zinc[300] }]} />
          <View style={[{ width: 40, height: 20, margin: spacing.sm, borderRadius: radius.md, backgroundColor: colors.zinc[300] }]} />
        </View>
        
        {/* Shadows */}
        <View style={styles.card}>
          <Text style={styles.tokenLabel">Sombras</Text>
          <View style={[{ width: 40, height: 20, margin: spacing.xs, ...shadows.md, backgroundColor: colors.zinc[300] }]} />
        </View>
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background.default,
  },
  content: {
    padding: spacing.lg,
  },
  sectionText: {
    fontSize: typography.fontSize.md,
    color: colors.zinc[700],
    fontWeight: typography.fontWeight.semibold,
    marginBottom: spacing.lg,
    marginTop: spacing.sm,
    fontFamily: typography.fontFamily.baseRN,
  },
  tokenLabel: {
    fontSize: typography.fontSize.sm,
    color: colors.zinc[600],
    marginBottom: spacing.xs,
    fontFamily: typography.fontFamily.baseRN,
  },
  card: {
    backgroundColor: colors.background.paper,
    borderRadius: radius.md,
    padding: spacing.lg,
    marginBottom: spacing.md,
    ...shadows.md,
  },
})
