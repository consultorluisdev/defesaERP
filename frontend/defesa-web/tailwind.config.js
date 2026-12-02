/** @type {import('tailwindcss').Config} */
import { colors } from "./src/design-system"

export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      animation: {
        'spin-slow': 'spin 20s linear infinite',
        'pulse-slow': 'pulse 3s ease-in-out infinite',
      },
      // Design system colors as CSS variables + Tailwind palette
      colors: {
        // Primary accent
        primary: colors.primary,
        // Amber/orange palette
        amber: colors.amber,
        orange: colors.orange,
        // Neutral - Zinc
        zinc: colors.zinc,
        // Neutral - Slate
        slate: colors.slate,
        // Status colors
        success: colors.success,
        info: colors.info,
        warning: colors.warning,
        error: colors.error,
        // Backgrounds
        background: colors.background,
        dark: colors.dark,
        // Borders
        border: colors.border,
        divider: colors.divider,
      },
    },
  },
  plugins: [],
}
