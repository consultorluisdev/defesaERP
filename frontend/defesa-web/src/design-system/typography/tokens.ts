/**
 * Design System - Typography Tokens
 * Shared between Web (Tailwind) and React Native
 */

export const typography = {
  // Font family
  fontFamily: {
    base: `"Segoe UI", "Helvetica Neue", Arial, sans-serif`,
    monospace: `"SF Mono", "Fira Mono", "Droid Sans Mono", monospace`,
    // React Native equivalent
    baseRN: "System",
    monospaceRN: "Monospace",
  },

  // Font size scale (rem units for Web, sp for RN)
  fontSize: {
    xs: { web: "0.75rem", rn: 12 },
    sm: { web: "0.875rem", rn: 14 },
    md: { web: "1rem", rn: 16 },
    lg: { web: "1.125rem", rn: 18 },
    xl: { web: "1.25rem", rn: 20 },
    "2xl": { web: "1.5rem", rn: 24 },
    "3xl": { web: "1.875rem", rn: 30 },
    "4xl": { web: "2.25rem", rn: 36 },
    "5xl": { web: "3rem", rn: 40 },
    "6xl": { web: "3.75rem", rn: 48 },
  },

  // Font weight
  fontWeight: {
    thin: 100,
    extralight: 200,
    light: 300,
    normal: 400,
    medium: 500,
    semibold: 600,
    bold: 700,
    extrabold: 800,
    black: 900,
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

  // Letter spacing
  letterSpacing: {
    tighter: "-0.05em",
    tight: "-0.025em",
    normal: "0em",
    wide: "0.025em",
    wider: "0.05em",
    widest: "0.1em",
  },
} as const

export type TypographyToken = keyof typeof typography
export type FontSize = typeof typography["fontSize"]
