import { Activity, CheckCircle, Clock, Users } from 'lucide-react';
import { StatCard } from '../Dashboard/StatCard';
import type { Indicadores } from '../../types/analise';

interface Props {
  indicadores: Indicadores;
}

export function AnaliseCards({ indicadores }: Props) {
  const cards = [
    {
      label: 'Total de Ocorrências',
      value: indicadores.totalOcorrencias,
      icon: Activity,
      color: 'blue' as const,
    },
    {
      label: 'Tempo Médio (min)',
      value: indicadores.tempoMedioAtendimento,
      icon: Clock,
      color: 'yellow' as const,
    },
    {
      label: 'Taxa de Resolução',
      value: `${indicadores.taxaResolucao}%`,
      icon: CheckCircle,
      color: 'green' as const,
    },
    {
      label: 'Equipes Mobilizadas',
      value: indicadores.equipesMobilizadas,
      icon: Users,
      color: 'purple' as const,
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
    </div>
  );
}
