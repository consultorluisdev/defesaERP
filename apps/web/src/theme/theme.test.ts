import { describe, expect, it } from 'vitest';
import { isThemeMode, resolveTheme } from './theme';

describe('tema', () => {
  it('reconhece apenas modos válidos', () => {
    expect(isThemeMode('light')).toBe(true);
    expect(isThemeMode('dark')).toBe(true);
    expect(isThemeMode('system')).toBe(true);
    expect(isThemeMode('neon')).toBe(false);
    expect(isThemeMode(null)).toBe(false);
  });

  it('resolve o modo sistema conforme a preferência do SO', () => {
    expect(resolveTheme('system', 'dark')).toBe('dark');
    expect(resolveTheme('system', 'light')).toBe('light');
  });

  it('mantém o modo escolhido quando não é sistema', () => {
    expect(resolveTheme('light', 'dark')).toBe('light');
    expect(resolveTheme('dark', 'light')).toBe('dark');
  });
});
