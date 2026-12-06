import { Activity } from 'lucide-react';
import { OperationalPageHeader } from '../Shared/OperationalPageHeader';
import type { AnalisePeriodo } from '../../types/analise';

interface Props {
  periodo: AnalisePeriodo;
  onChange: (p: AnalisePeriodo) => void;
}

const opcoes: { value: AnalisePeriodo; label: string }[] = [
  { value: '7d', label: '7 dias' },
  { value: '30d', label: '30 dias' },
  { value: '90d', label: '90 dias' },
  { value: 'ano', label: 'Ano' },
];

export function AnaliseHeader({ periodo, onChange }: Props) {
  return (
    <OperationalPageHeader
      eyebrow="Inteligência operacional"
      title="Análises"
      description="Explore indicadores, distribuição por região e tendências de atendimento."
      icon={<Activity size={15} />}
      action={
        <div className="flex gap-1 rounded-xl border border-white/15 bg-slate-950/30 p-1">
          {opcoes.map((o) => (
            <button
              key={o.value}
              type="button"
              onClick={() => onChange(o.value)}
              aria-pressed={periodo === o.value}
              className={`rounded-lg px-3 py-2 text-sm font-semibold transition ${
                periodo === o.value
                  ? 'bg-white text-slate-900'
                  : 'text-slate-300 hover:bg-white/10 hover:text-white'
              }`}
            >
              {o.label}
            </button>
          ))}
        </div>
      }
    />
  );
}
