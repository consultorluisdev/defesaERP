/**
 * Design System - Color Tokens
 * Shared between Web (Tailwind) and React Native
 * 
 * Based on the DefesaERP palette:
 * - Orange primary accent
 * - Navy/Slate neutrals
 * - Green for API online
 * - Red for API offline
 */

export const colors = {
  // Primary accent (gradient: from-orange-400 to-orange-600)
  primary: {
    50: "#FFF7ED",
    100: "#FFEDD5",
    200: "#FED7AA",
    300: "#FDBA74",
    400: "#FB923C",
    500: "#FF8000",
    600: "#EA580C",
    700: "#C2410C",
    800: "#9A3412",
    900: "#7C3A17",
    950: "#431407",
  },

  // Amber variations
  amber: {
    50: "#FFFBEB",
    100: "#FEF3C7",
    200: "#FDE68A",
    300: "#FCD34D",
    400: "#FBBF24",
    500: "#F59E0B",
    600: "#D97706",
    700: "#B45309",
    800: "#92400E",
    900: "#78350F",
    950: "#451A03",
  },

  // Orange variations
  orange: {
    300: "#FDBA74",
    400: "#FB923C",
    500: "#F97316",
    600: "#EA580C",
    700: "#C2410C",
    800: "#9A3412",
    900: "#7C2D12",
    950: "#431407",
  },

  // Neutral - Zinc (existing: zinc-100 to zinc-900)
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

  // Neutral - Slate (existing: gray-50 to gray-950)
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
    950: "#051210",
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
    default: "#F8FAFC", // slate-100
    paper: "#FFFFFF",
    muted: "#F1F5F9", // slate-100 alternative
  },
  dark: {
    background: "#07172D",
    paper: "#102744",
    surface: "#06152A",
    card: "#102744",
  },

  // Border and divider
  border: "#E2E8F0",
  divider: "#F1F5F9",
} as const

export type ColorToken = keyof typeof colors
export type ColorShade = `${ColorToken}/${number}`
