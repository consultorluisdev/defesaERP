import { boxShadows } from './tokens';
import {
  darkThemeColors,
  lightThemeColors,
  type ResolvedTheme,
  type ThemeColors,
} from './theme';

/** Nome da variável CSS para cada cor semântica do tema. */
export const CSS_VAR_BY_KEY: Record<keyof ThemeColors, string> = {
  background: '--app-bg',
  surface: '--app-surface',
  card: '--app-card',
  paper: '--app-paper',
  muted: '--app-muted',
  text: '--app-text',
  textMuted: '--app-text-muted',
  textInverse: '--app-text-inverse',
  primary: '--app-primary',
  primaryDark: '--app-primary-dark',
  primarySoft: '--app-primary-soft',
  success: '--app-success',
  info: '--app-info',
  warning: '--app-warning',
  error: '--app-error',
  border: '--app-border',
  divider: '--app-divider',
};

export type CssVariableMap = Record<`--app-${string}`, string>;

/** Gera as variáveis CSS (cores + sombras) para o tema resolvido. */
export function cssVariablesFor(theme: ResolvedTheme): CssVariableMap {
  const palette = theme === 'dark' ? darkThemeColors : lightThemeColors;
  const vars = {} as CssVariableMap;

  for (const key of Object.keys(CSS_VAR_BY_KEY) as (keyof ThemeColors)[]) {
    vars[CSS_VAR_BY_KEY[key] as `--app-${string}`] = palette[key];
  }

  vars['--app-shadow-sm'] = boxShadows.sm;
  vars['--app-shadow-md'] = boxShadows.md;
  vars['--app-shadow-lg'] = boxShadows.lg;
  vars['--app-shadow-xl'] = boxShadows.xl;

  return vars;
}
