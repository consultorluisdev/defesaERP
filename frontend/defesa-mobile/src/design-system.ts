/**
 * Design System - React Native Tokens
 * Mapped from the web design system (DefesaERP colors/typography)
 * Compatible with React Native StyleSheet
 */

export const colors = {
  // Primary accent
  primary: {
    50: "#FFF7ED",
    100: "#FFEDD5",
    200: "#FED7AA",
    300: "#FDCD96",
    400: "#FAB23B",
    500: "#F59E0B",
    600: "#EA580C",
    700: "#C2410C",
    800: "#9A3412",
    900: "#7C3A17",
    950: "#431407",
  },
  // Amber variations
  amber: {
    50: "#FFFEFE",
    100: "#FEF6E6",
    200: "#FDF4ED",
    300: "#FCD3E7",
    400: "#F8BBD0",
    500: "#F48FB1",
    600: "#F06529",
    700: "#E65B23",
    800: "#D94F0E",
    900: "#B45F06",
    950: "#78350F",
  },
  // Orange variations
  orange: {
    300: "#FFD6E7",
    400: "#FFC0CB",
    500: "#FF8800",
    600: "#FF5500",
    700: "#DD2C00",
    800: "#AA1C00",
    900: "#7A0903",
    950: "#430101",
  },
  // Neutral - Zinc
  zinc: {
    50: "#FAFAFA",
    100: "#F4F4F5",
    200: "#E4E4E7",
    300: "#D4D4D8",
    400: "#A3A3A7",
    500: "#737373",
    600: "#52525B",
    700: "#3F3F46",
    800: "#27272A",
    900: "#18181B",
    950: "#0F0F0F",
  },
  // Neutral - Slate
  slate: {
    50: "#F8FAFC",
    100: "#F1F5F9",
    200: "#E2E8F0",
    300: "#CBD5E1",
    400: "#94A3B8",
    500: "#64748B",
    600: "#475569",
    700: "#1E293B",
    800: "#0F172A",
    900: "#020617",
    950: "#010409",
  },
  // Status colors
  success: {
    50: "#ECFDF5",
    100: "#D1FAE5",
    500: "#10B981",
    600: "#059669",
  },
  info: {
    50: "#E0F2FE",
    100: "#BAE6FD",
    500: "#3B82F6",
    600: "#2563EB",
  },
  warning: {
    50: "#FFFBEB",
    100: "#FEF3C7",
    500: "#F59E0B",
    600: "#EAB308",
  },
  error: {
    50: "#FEF2F2",
    100: "#FECACA",
    500: "#EF4444",
    600: "#DC2626",
    950: "#1F1F23",
  },
  // Backgrounds
  background: {
    default: "#F8FAFC",
    paper: "#FFFFFF",
    muted: "#F1F5F9",
  },
  dark: {
    background: "#0F172A",
    paper: "#1E293B",
    surface: "#0D1321",
    card: "#1E293B",
  },
  // Borders
  border: "#E2E8F0",
  divider: "#F1F5F9",
} as const

export type ColorToken = keyof typeof colors

export const typography = {
  // Font family - mapped for React Native
  fontFamily: {
    base: "System",
    baseRN: "System",
    monospace: "Monospace",
  },
  // Font size in sp (React Native) / rem (Web)
  fontSize: {
    xs: 12,
    sm: 14,
    md: 16,
    lg: 18,
    xl: 20,
    "2xl": 24,
    "3xl": 30,
    "4xl": 36,
    "5xl": 40,
    "6xl": 48,
  },
  // Font weight
  fontWeight: {
    thin: "100",
    light: "300",
    normal: "400",
    medium: "500",
    semibold: "600",
    bold: "700",
    extrabold: "800",
    black: "900",
  },
  // Line height
  lineHeight: {
    none: "1",
    tight: "1.25",
    snug: "1.375",
    normal: "1.5",
    relaxed: "1.625",
    loose: "2",
  },
} as const

export type TypographyToken = keyof typeof typography

export const spacing = {
  // In pixels (RN) / rem (Web base 16px)
  xs: 4,
  sm: 8,
  md: 12,
  lg: 16,
  xl: 24,
  "2xl": 32,
  "3xl": 48,
  "4xl": 64,
} as const

export type SpacingToken = keyof typeof spacing

export const radius = {
  none: 0,
  sm: 4,
  md: 6,
  lg: 8,
  xl: 12,
  full: 9999,
} as const

export type RadiusToken = keyof typeof radius

export const shadows = {
  none: "none",
  sm: {
    elevation: 1,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 2,
  },
  md: {
    elevation: 4,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 6,
  },
  lg: {
    elevation: 8,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 15,
  },
} as const

export type ShadowToken = keyof typeof shadows
