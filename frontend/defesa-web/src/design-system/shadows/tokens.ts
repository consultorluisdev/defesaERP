/**
 * Design System - Shadow Tokens
 * Shared between Web (Tailwind) and React Native
 */

export const shadows = {
  // No shadow
  none: "none",

  // Small shadow (input borders, small elements)
  sm: {
    web: "0 1px 2px 0 rgba(0, 0, 0, 0.05)",
    rn: {
      elevation: 1,
      shadowColor: "#000",
      shadowOffset: { width: 0, height: 1 },
      shadowOpacity: 0.05,
      shadowRadius: 2,
      shadowSpread: 0,
    },
  },

  // Medium shadow (cards, modals)
  md: {
    web: "0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px 0 rgba(0, 0, 0, 0.06)",
    rn: {
      elevation: 4,
      shadowColor: "#000",
      shadowOffset: { width: 0, height: 2 },
      shadowOpacity: 0.1,
      shadowRadius: 6,
      shadowSpread: 0,
    },
  },

  // Large shadow (panels, elevated components)
  lg: {
    web: "0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05)",
    rn: {
      elevation: 8,
      shadowColor: "#000",
      shadowOffset: { width: 0, height: 4 },
      shadowOpacity: 0.1,
      shadowRadius: 15,
      shadowSpread: 0,
    },
  },

  // XL shadow (deep elevation)
  xl: {
    web: "0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)",
    rn: {
      elevation: 16,
      shadowColor: "#000",
      shadowOffset: { width: 0, height: 10 },
      shadowOpacity: 0.1,
      shadowRadius: 25,
      shadowSpread: 0,
    },
  },
} as const

export type ShadowToken = keyof typeof shadows
export type ShadowValue = typeof shadows[keyof typeof shadows]
