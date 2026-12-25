import { describe, expect, it } from 'vitest';
import { formatCompactCurrency, formatCurrency, formatPercent, initialsFromName } from './format';

describe('formatadores', () => {
  it('formata moeda em BRL', () => {
    expect(formatCurrency(48250).replace(/\u00a0/g, ' ')).toBe('R$ 48.250,00');
    expect(formatCompactCurrency(48250).replace(/\u00a0/g, ' ')).toBe('R$ 48,3 mil');
  });

  it('formata percentual com sinal', () => {
    expect(formatPercent(12.4)).toBe('+12,4%');
    expect(formatPercent(-0.4)).toBe('-0,4%');
  });

  it('gera iniciais a partir do nome', () => {
    expect(initialsFromName('Ana Martins')).toBe('AM');
    expect(initialsFromName('Luis')).toBe('L');
  });
});
