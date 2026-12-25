import { useColorScheme } from 'react-native';
import {
  radius,
  shadows,
  spacing,
  typography,
  lightThemeColors,
  darkThemeColors,
  resolveThemeMode,
  type ThemeMode,
  type ResolvedTheme,
  type ThemeColors,
  type TypographyToken,
  type SpacingToken,
  type RadiusToken,
  type ShadowsToken,
} from '@rn-app-template/design-system';

export type { ThemeMode, ResolvedTheme, ThemeColors };

export interface AppTheme {
  mode: ResolvedTheme;
  colors: ThemeColors;
  typography: TypographyToken;
  spacing: SpacingToken;
  radius: RadiusToken;
  shadows: ShadowsToken;
}

const lightTheme: AppTheme = {
  mode: 'light',
  colors: lightThemeColors,
  typography,
  spacing,
  radius,
  shadows,
};

const darkTheme: AppTheme = {
  mode: 'dark',
  colors: darkThemeColors,
  typography,
  spacing,
  radius,
  shadows,
};

export const themes = { light: lightTheme, dark: darkTheme } as const;

export function resolveTheme(mode: ThemeMode, scheme: ReturnType<typeof useColorScheme>): ResolvedTheme {
  return resolveThemeMode(mode, scheme);
}

export function useAppTheme(mode: ThemeMode): AppTheme {
  const scheme = useColorScheme();
  return themes[resolveTheme(mode, scheme)];
}
