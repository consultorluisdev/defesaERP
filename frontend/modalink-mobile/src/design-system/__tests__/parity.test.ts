import { colors, radius } from '../tokens';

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

describe('design-system parity (imagem + Docs)', () => {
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

  it('raios batem com a imagem (4/8/12/16/999)', () => {
    expect(radius).toEqual({ none: 0, sm: 4, md: 8, lg: 12, xl: 16, full: 999 });
  });
});
