/**
 * Design System - DefesaERP
 * Shared tokens between Web (React/ Tailwind) and React Native
 * 
 * Usage in Web (Tailwind):
 *  - Import tokens and use via `designSystem.*` CSS vars or extend tailwind config
 *  - Class: `bg-primary-500`, `text-zinc-800`, `p-4`
 * 
 * Usage in React Native:
 *  - Import tokens and apply stylesheet.create({...})
 *  - Style: `color: colors.primary[600]`, `fontSize: typography.fontSize.lg.web`
 */

export { colors } from "./colors/tokens"
export { typography } from "./typography/tokens"
export { spacing } from "./spacing/tokens"
export { radius } from "./radius/tokens"
export { shadows } from "./shadows/tokens"

export type {
  ColorToken,
  ColorShade,
  TypographyToken,
  FontSize,
  SpacingToken,
  SpacingValue,
  RadiusToken,
  RadiusValue,
  ShadowToken,
  ShadowValue,
} as designSystem
