// Teste de paridade entre os tokens web e mobile.
// Rode com: npx jest src/design-system/__tests__/parity.test.ts
// Requer jest configurado no projeto (expo tem preset pronto).

import { colors } from '../tokens';

// Valores canônicos extraídos de frontend/defesa-web/src/design-system/colors/tokens.ts
// Atualize este objeto se o web mudar (e vice-versa).
const WEB_CANONICAL = {
  primary500: '#FF8000',
  primary700: '#C2410C',
  darkBackground: '#07172D',
  darkPaper: '#102744',
  darkSurface: '#06152A',
  darkCard: '#102744',
  success500: '#10B981',
  info500: '#3B82F6',
  warning500: '#F59E0B',
  error500: '#EF4444',
  border: '#E2E8F0',
  divider: '#F1F5F9',
} as const;

describe('design-system parity web <-> mobile', () => {
  it('primary.500 é #FF8000 (fonte canônica web)', () => {
    expect(colors.primary[500]).toBe(WEB_CANONICAL.primary500);
  });

  it('primary.700 é #C2410C', () => {
    expect(colors.primary[700]).toBe(WEB_CANONICAL.primary700);
  });

  it('dark.background é #07172D', () => {
    expect(colors.dark.background).toBe(WEB_CANONICAL.darkBackground);
  });

  it('dark.paper é #102744', () => {
    expect(colors.dark.paper).toBe(WEB_CANONICAL.darkPaper);
  });

  it('dark.surface é #06152A', () => {
    expect(colors.dark.surface).toBe(WEB_CANONICAL.darkSurface);
  });

  it('dark.card é #102744', () => {
    expect(colors.dark.card).toBe(WEB_CANONICAL.darkCard);
  });

  it('cores de status batem com o web', () => {
    expect(colors.success[500]).toBe(WEB_CANONICAL.success500);
    expect(colors.info[500]).toBe(WEB_CANONICAL.info500);
    expect(colors.warning[500]).toBe(WEB_CANONICAL.warning500);
    expect(colors.error[500]).toBe(WEB_CANONICAL.error500);
  });

  it('border e divider batem com o web', () => {
    expect(colors.border).toBe(WEB_CANONICAL.border);
    expect(colors.divider).toBe(WEB_CANONICAL.divider);
  });

  it('amber não contém valores rosados (regressão do bug anterior)', () => {
    // No design-system.ts antigo, amber.500 era #F48FB1 (rosa). Não pode voltar.
    expect(colors.amber[500]).toBe('#F59E0B');
    expect(colors.amber[300]).toBe('#FCD34D');
    expect(colors.amber[400]).toBe('#FBBF24');
  });
});
