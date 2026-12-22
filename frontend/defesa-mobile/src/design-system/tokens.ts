// Fonte canônica: frontend/defesa-web/src/design-system
// Alinhado em 21/12/2026 conforme Docs/DESIGN_SYSTEM.md (DS-04).
// NÃO alterar valores sem atualizar também o web e o teste de paridade.

export const colors = {
  primary: {
    50: '#FFF7ED',
    100: '#FFEDD5',
    200: '#FED7AA',
    300: '#FDBA74',
    400: '#FB923C',
    500: '#FF8000',
    600: '#EA580C',
    700: '#C2410C',
    800: '#9A3412',
    900: '#7C3A17',
    950: '#431407',
  },
  amber: {
    50: '#FFFBEB',
    100: '#FEF3C7',
    200: '#FDE68A',
    300: '#FCD34D',
    400: '#FBBF24',
    500: '#F59E0B',
    600: '#D97706',
    700: '#B45309',
    800: '#92400E',
    900: '#78350F',
    950: '#451A03',
  },
  orange: {
    300: '#FDBA74',
    400: '#FB923C',
    500: '#F97316',
    600: '#EA580C',
    700: '#C2410C',
    800: '#9A3412',
    900: '#7C2D12',
    950: '#431407',
  },
  zinc: {
    50: '#FAFAFA',
    100: '#F4F4F5',
    200: '#E4E4E7',
    300: '#D4D4D8',
    400: '#A3A3A7',
    500: '#737373',
    600: '#52525B',
    700: '#3F3F46',
    800: '#27272A',
    900: '#18181B',
    950: '#0F0F0F',
  },
  slate: {
    50: '#F8FAFC',
    100: '#F1F5F9',
    200: '#E2E8F0',
    300: '#CBD5E1',
    400: '#94A3B8',
    500: '#64748B',
    600: '#475569',
    700: '#1E293B',
    800: '#0F172A',
    900: '#020617',
    950: '#010409',
  },
  success: {
    50: '#ECFDF5',
    100: '#D1FAE5',
    500: '#10B981',
    600: '#059669',
    950: '#051210',
  },
  info: {
    50: '#E0F2FE',
    100: '#BAE6FD',
    500: '#3B82F6',
    600: '#2563EB',
  },
  warning: {
    50: '#FFFBEB',
    100: '#FEF3C7',
    500: '#F59E0B',
    600: '#EAB308',
  },
  error: {
    50: '#FEF2F2',
    100: '#FECACA',
    500: '#EF4444',
    600: '#DC2626',
    950: '#1F1F23',
  },
  background: {
    default: '#F8FAFC',
    paper: '#FFFFFF',
    muted: '#F1F5F9',
  },
  dark: {
    background: '#07172D',
    paper: '#102744',
    surface: '#06152A',
    card: '#102744',
  },
  border: '#E2E8F0',
  divider: '#F1F5F9',
} as const;

export const typography = {
  fontFamily: {
    base: 'System',
    monospace: 'monospace',
  },
  fontSize: {
    xs: 12,
    sm: 14,
    md: 16,
    lg: 18,
    xl: 20,
    '2xl': 24,
    '3xl': 30,
    '4xl': 36,
    '5xl': 40,
    '6xl': 48,
  },
  fontWeight: {
    thin: '100',
    extralight: '200',
    light: '300',
    normal: '400',
    medium: '500',
    semibold: '600',
    bold: '700',
    extrabold: '800',
    black: '900',
  },
  lineHeight: {
    none: 1,
    tight: 1.25,
    snug: 1.375,
    normal: 1.5,
    relaxed: 1.625,
    loose: 2,
  },
  letterSpacing: {
    tighter: -0.05,
    tight: -0.025,
    normal: 0,
    wide: 0.025,
    wider: 0.05,
    widest: 0.1,
  },
} as const;

export const spacing = {
  xs: 4,
  sm: 8,
  md: 12,
  lg: 16,
  base: 16,
  xl: 24,
  '2xl': 32,
  '3xl': 48,
  // escala numérica (equivale ao Tailwind × 4px)
  0: 0,
  1: 4,
  2: 8,
  3: 12,
  4: 16,
  5: 20,
  6: 24,
  8: 32,
  10: 40,
  12: 48,
  16: 64,
  20: 80,
  24: 96,
} as const;

export const radius = {
  none: 0,
  sm: 2,
  small: 4,
  medium: 6,
  large: 8,
  xlarge: 12,
  full: 9999,
} as const;

// Sombras RN válidas: sem `shadowSpread` (não existe na API do RN).
export const shadows = {
  none: {},
  sm: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 2,
    elevation: 1,
  },
  md: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 6,
    elevation: 4,
  },
  lg: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.1,
    shadowRadius: 15,
    elevation: 8,
  },
  xl: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 20 },
    shadowOpacity: 0.1,
    shadowRadius: 25,
    elevation: 16,
  },
} as const;

export type ColorToken = typeof colors;
export type TypographyToken = typeof typography;
export type SpacingToken = typeof spacing;
export type RadiusToken = typeof radius;
export type ShadowsToken = typeof shadows;
