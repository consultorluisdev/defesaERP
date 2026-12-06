import { AlertTriangle, Droplets, Minus, Mountain, TrendingDown, TrendingUp } from 'lucide-react';
import { StatCard } from '../Dashboard/StatCard';
import type { PrevisaoIA } from '../../types/iaPredict';

interface Props {
  previsao: PrevisaoIA;
}

export function IAPredictCards({ previsao }: Props) {
  const TrendIcon =
    previsao.tendencia7d === 'Subindo'
      ? TrendingUp
      : previsao.tendencia7d === 'Caindo'
        ? TrendingDown
        : Minus;
  const cards = [
    {
      label: 'Probabilidade de Enchente',
      value: `${previsao.probabilidadeEnchente}%`,
      icon: Droplets,
      color: 'blue' as const,
    },
    {
      label: 'Risco de Deslizamento',
      value: `${previsao.riscoDeslizamento}%`,
      icon: Mountain,
      color: 'orange' as const,
    },
    {
      label: 'Índice Geral de Risco',
      value: previsao.indiceGeralRisco,
      icon: AlertTriangle,
      color: 'red' as const,
    },
  ];

  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
      {cards.map((c) => {
        return (
          <StatCard
            key={c.label}
            title={c.label}
            value={c.value}
            icon={<c.icon size={20} />}
            color={c.color}
          />
        );
      })}
      <StatCard
        title="Tendência 7 dias"
        value={previsao.tendencia7d}
        icon={<TrendIcon size={20} />}
        color={previsao.tendencia7d === 'Subindo' ? 'red' : previsao.tendencia7d === 'Caindo' ? 'green' : 'blue'}
      />
    </div>
  );
}
