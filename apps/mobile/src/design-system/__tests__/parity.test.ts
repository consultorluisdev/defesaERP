import { colors, radius } from '../tokens';
import { themes } from '../theme';
import { darkThemeColors, lightThemeColors } from '@rn-app-template/design-system';
import tokenJson from '@rn-app-template/design-system/token.json';

const CANON = {
  primary500: '#FF8000',
  primaryDark: '#0B1F3B',
  darkBackground: '#07172D',
  darkCard: '#102744',
  success500: '#22C55E',
  info500: '#3B82F6',
  warning500: '#FACC15',
  error500: '#EF4444',
  slate700: '#334155',
  zinc200: '#E5E7EB',
} as const;

describe('design-system parity (tokens compartilhados + token.json)', () => {
  it('cores principais batem com a referência', () => {
    expect(colors.primary[500]).toBe(CANON.primary500);
    expect(colors.primaryDark.DEFAULT).toBe(CANON.primaryDark);
    expect(colors.dark.background).toBe(CANON.darkBackground);
    expect(colors.dark.card).toBe(CANON.darkCard);
    expect(colors.success[500]).toBe(CANON.success500);
    expect(colors.info[500]).toBe(CANON.info500);
    expect(colors.warning[500]).toBe(CANON.warning500);
    expect(colors.error[500]).toBe(CANON.error500);
    expect(colors.slate[700]).toBe(CANON.slate700);
    expect(colors.zinc[200]).toBe(CANON.zinc200);
  });

  it('token.json espelha os tokens do pacote compartilhado', () => {
    expect(tokenJson.primary500).toBe(colors.primary[500]);
    expect(tokenJson.primary700).toBe(colors.primary[700]);
    expect(tokenJson.darkBackground).toBe(colors.dark.background);
    expect(tokenJson.darkPaper).toBe(colors.dark.paper);
    expect(tokenJson.darkSurface).toBe(colors.dark.surface);
    expect(tokenJson.darkCard).toBe(colors.dark.card);
    expect(tokenJson.success500).toBe(colors.success[500]);
    expect(tokenJson.info500).toBe(colors.info[500]);
    expect(tokenJson.warning500).toBe(colors.warning[500]);
    expect(tokenJson.error500).toBe(colors.error[500]);
    expect(tokenJson.border).toBe(colors.border);
    expect(tokenJson.divider).toBe(colors.divider);
  });

  it('raios batem com a imagem (4/8/12/16/999)', () => {
    expect(radius).toEqual({ none: 0, sm: 4, md: 8, lg: 12, xl: 16, full: 999 });
  });

  it('temas semânticos usam a paleta compartilhada', () => {
    expect(lightThemeColors.primary).toBe(colors.primary[500]);
    expect(darkThemeColors.background).toBe(colors.dark.background);
    expect(themes.dark.colors.background).toBe(colors.dark.background);
    expect(themes.light.colors.background).toBe(colors.background.default);
  });
});
