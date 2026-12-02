import React from "react";
import { View, Text, TouchableOpacity, StyleSheet } from "react-native";
import { colors, typography, spacing, radius } from "../design-system";

export const Header: React.FC<{ 
  title: string; 
  onBack?: () => void; 
  onThemeToggle?: () => void; 
  dark?: boolean; 
}> = ({ title, onBack, onThemeToggle, dark }) => {
  return (
    <View style={styles.container}>
      <View style={styles.startArea}>
        {onBack && (
          <TouchableOpacity style={styles.backButton} onPress={onBack}>
            <Text style={styles.backButtonText}>← Voltar</Text>
          </TouchableOpacity>
        )}
        <Text style={styles.title}>{title}</Text>
      </View>
      
      {onThemeToggle && (
        <TouchableOpacity style={styles.themeButton} onPress={onThemeToggle}>
          <Text style={styles.themeButtonText}>
            {dark ? "☀️ Claro" : "🌚 Escuro"}
          </Text>
        </TouchableOpacity>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: colors.background.default,
    borderBottomWidth: 1,
    borderBottomColor: colors.divider,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.md,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  
  startArea: {
    flexDirection: "row",
    alignItems: "center",
  },
  
  title: {
    color: colors.zinc[900],
    fontSize: typography.fontSize.lg,
    fontWeight: typography.fontWeight.bold,
    marginLeft: spacing.sm,
    fontFamily: typography.fontFamily.baseRN,
  },
  
  backButton: {
    padding: spacing.xs,
  },
  
  backButtonText: {
    color: colors.zinc[600],
    fontSize: typography.fontSize.sm,
  },
  
  themeButton: {
    backgroundColor: colors.zinc[100],
    borderRadius: radius.sm,
    paddingHorizontal: spacing.sm,
    paddingVertical: spacing.xs,
    marginLeft: spacing.lg,
  },
  
  themeButtonText: {
    color: colors.zinc[700],
    fontSize: typography.fontSize.sm,
    fontWeight: typography.fontWeight.medium,
  },
});

export default Header;
