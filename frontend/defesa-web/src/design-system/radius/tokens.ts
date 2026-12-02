/**
 * Design System - Border Radius Tokens
 * Shared between Web (Tailwind) and React Native
 */

export const radius = {
  // Tiny radius (2px)
  none: 0,
  sm: 2,
  // Small radius (4px - inputs, buttons small)
  small: 4,
  // Medium radius (6px - cards, chips)
  medium: 6,
  // Large radius (8px - modals, larger cards)
  large: 8,
  // Extra large (12px - pill buttons)
  xlarge: 12,
  // Full radius (9999px - circular avatars, pills)
  full: 9999,
} as const

export type RadiusToken = keyof typeof radius
export type RadiusValue = typeof radius
