import { useColorScheme } from 'react-native';
import { colors, radius, shadows, spacing, typography } from './tokens';

export type ThemeMode = 'light' | 'dark' | 'system';
export type ResolvedTheme = 'light' | 'dark';

export interface AppTheme {
  mode: ResolvedTheme;
  colors: {
    // superfícies
    background: string;
    surface: string;
    card: string;
    paper: string;
    muted: string;
    // texto
    text: string;
    textMuted: string;
    textInverse: string;
    // marca
    primary: string;
    primaryDark: string;
    primarySoft: string;
    // status
    success: string;
    info: string;
    warning: string;
    error: string;
    // bordas
    border: string;
    divider: string;
  };
  typography: typeof typography;
  spacing: typeof spacing;
  radius: typeof radius;
  shadows: typeof shadows;
}

const sharedTypography = typography;
const sharedSpacing = spacing;
const sharedRadius = radius;
const sharedShadows = shadows;

const lightTheme: AppTheme = {
  mode: 'light',
  colors: {
    background: colors.background.default,
    surface: colors.background.paper,
    card: colors.background.paper,
    paper: colors.background.paper,
    muted: colors.background.muted,
    text: colors.slate[900],
    textMuted: colors.slate[500],
    textInverse: colors.background.paper,
    primary: colors.primary[500],
    primaryDark: colors.primary[700],
    primarySoft: colors.primary[50],
    success: colors.success[500],
    info: colors.info[500],
    warning: colors.warning[500],
    error: colors.error[500],
    border: colors.border,
    divider: colors.divider,
  },
  typography: sharedTypography,
  spacing: sharedSpacing,
  radius: sharedRadius,
  shadows: sharedShadows,
};

const darkTheme: AppTheme = {
  mode: 'dark',
  colors: {
    background: colors.dark.background,
    surface: colors.dark.surface,
    card: colors.dark.card,
    paper: colors.dark.paper,
    muted: colors.dark.surface,
    text: colors.slate[50],
    textMuted: colors.slate[400],
    textInverse: colors.slate[900],
    primary: colors.primary[500],
    primaryDark: colors.primary[700],
    primarySoft: colors.primary[950],
    success: colors.success[500],
    info: colors.info[500],
    warning: colors.warning[500],
    error: colors.error[500],
    border: '#1E293B',
    divider: '#102744',
  },
  typography: sharedTypography,
  spacing: sharedSpacing,
  radius: sharedRadius,
  shadows: sharedShadows,
};

export const themes = { light: lightTheme, dark: darkTheme } as const;

export function resolveTheme(mode: ThemeMode, scheme: ReturnType<typeof useColorScheme>): ResolvedTheme {
  if (mode === 'system') return scheme === 'dark' ? 'dark' : 'light';
  return mode;
}

export function useAppTheme(mode: ThemeMode): AppTheme {
  const scheme = useColorScheme();
  return themes[resolveTheme(mode, scheme)];
}
