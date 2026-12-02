/**
 * Design System - Spacing Tokens
 * Shared between Web (Tailwind) and React Native
 * 
 * Based on existing Tailwind: p-2, p-4, p-6, p-8, m-4, etc.
 * 1rem = 16px base
 */

export const spacing = {
  // Tiny spacing (0.25rem = 4px)
  xs: { web: "0.25rem", rn: 4 },
  sm: { web: "0.5rem", rn: 8 },

  // Small spacing (0.75rem = 12px)
  md: { web: "0.75rem", rn: 12 },
  lg: { web: "1rem", rn: 16 },

  // Medium spacing (1rem = 16px = Tailwind p-4 / m-4)
  base: { web: "1rem", rn: 16 },
  xl: { web: "1.5rem", rn: 24 },

  // Large spacing (2rem = 32px = Tailwind p-8 / m-8)
  2xl: { web: "2rem", rn: 32 },
  3xl: { web: "3rem", rn: 48 },

  // Horizontal / Vertical utilities
  // These map to Tailwind's h-, w-, gap-, p-, m- utilities
  // px-* = padding/margin x-axis, py-* = y-axis, pt-/pr-/pb-/pl- = sides
  0: { web: "0", rn: 0 },
  1: { web: "0.25rem", rn: 4 },
  2: { web: "0.5rem", rn: 8 },
  3: { web: "0.75rem", rn: 12 },
  4: { web: "1rem", rn: 16 },
  5: { web: "1.25rem", rn: 20 },
  6: { web: "1.5rem", rn: 24 },
  8: { web: "2rem", rn: 32 },
  10: { web: "2.5rem", rn: 40 },
  12: { web: "3rem", rn: 48 },
  16: { web: "4rem", rn: 64 },
  20: { web: "5rem", rn: 80 },
  24: { web: "6rem", rn: 96 },
} as const

export type SpacingToken = keyof typeof spacing
export type SpacingValue = typeof spacing[keyof typeof spacing]
