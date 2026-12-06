import { CalendarClock, MapPin, UserRound } from 'lucide-react';
import type { Vistoria } from '../../types/vistoria';

interface VistoriaCardProps {
  vistoria: Vistoria;
  onSelect: (vistoria: Vistoria) => void;
}

const statusClasses: Record<string, string> = {
  Agendada:
    'border-sky-200 bg-sky-50 text-sky-700 dark:border-sky-900 dark:bg-sky-950/50 dark:text-sky-300',
  EmAndamento:
    'border-amber-200 bg-amber-50 text-amber-700 dark:border-amber-900 dark:bg-amber-950/50 dark:text-amber-300',
  Concluida:
    'border-emerald-200 bg-emerald-50 text-emerald-700 dark:border-emerald-900 dark:bg-emerald-950/50 dark:text-emerald-300',
  Cancelada:
    'border-rose-200 bg-rose-50 text-rose-700 dark:border-rose-900 dark:bg-rose-950/50 dark:text-rose-300',
};

const priorityClasses: Record<string, string> = {
  Urgente: 'bg-rose-100 text-rose-800 dark:bg-rose-950/60 dark:text-rose-300',
  Alta: 'bg-orange-100 text-orange-800 dark:bg-orange-950/60 dark:text-orange-300',
  Media: 'bg-amber-100 text-amber-800 dark:bg-amber-950/60 dark:text-amber-300',
  Baixa: 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950/60 dark:text-emerald-300',
};

const formatLabel = (value: string) =>
  value.replace(/([a-z])([A-Z])/g, '$1 $2').replace(/^./, (letter) => letter.toUpperCase());

const formatDate = (value?: string | null) => {
  if (!value) return 'Sem data agendada';
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return 'Data não disponível';

  return date.toLocaleString('pt-BR', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  });
};

export function VistoriaCard({ vistoria, onSelect }: VistoriaCardProps) {
  return (
    <button
      type="button"
      onClick={() => onSelect(vistoria)}
      className="group flex min-h-64 w-full flex-col rounded-2xl border border-slate-200 bg-white p-5 text-left shadow-sm transition hover:-translate-y-0.5 hover:border-cyan-300 hover:shadow-lg hover:shadow-slate-900/5 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-600 dark:border-slate-800 dark:bg-slate-900 dark:hover:border-cyan-800"
    >
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0">
          <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-slate-500 dark:text-slate-400">
            Protocolo
          </p>
          <p className="mt-1 truncate text-base font-bold text-slate-900 dark:text-white">
            {vistoria.protocolo}
          </p>
        </div>
        <span
          className={`shrink-0 rounded-full border px-2.5 py-1 text-[11px] font-semibold ${statusClasses[vistoria.status] ?? 'border-slate-200 bg-slate-100 text-slate-700 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300'}`}
        >
          {formatLabel(vistoria.status)}
        </span>
      </div>

      <div className="mt-4 flex flex-wrap items-center gap-2">
        <span className="rounded-lg bg-cyan-50 px-2.5 py-1 text-xs font-medium text-cyan-800 dark:bg-cyan-950/50 dark:text-cyan-200">
          {formatLabel(vistoria.tipo)}
        </span>
        <span
          className={`rounded-lg px-2.5 py-1 text-xs font-semibold ${priorityClasses[vistoria.prioridade] ?? 'bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-300'}`}
        >
          Prioridade {formatLabel(vistoria.prioridade)}
        </span>
      </div>

      <div className="mt-4 space-y-3 text-sm text-slate-600 dark:text-slate-300">
        <p className="flex items-start gap-2">
          <MapPin size={16} className="mt-0.5 shrink-0 text-slate-400" />
          <span className="line-clamp-2">
            {vistoria.endereco}
            {vistoria.bairro ? `, ${vistoria.bairro}` : ''}
            {vistoria.municipio ? ` — ${vistoria.municipio}` : ''}
          </span>
        </p>
        <p className="flex items-center gap-2">
          <UserRound size={16} className="shrink-0 text-slate-400" />
          <span className="truncate">{vistoria.solicitante}</span>
        </p>
        <p className="flex items-center gap-2">
          <CalendarClock size={16} className="shrink-0 text-slate-400" />
          <span>{formatDate(vistoria.dataAgendamento)}</span>
        </p>
      </div>

      <div className="mt-auto flex items-center justify-between border-t border-slate-100 pt-4 dark:border-slate-800">
        <span className="text-xs text-slate-500 dark:text-slate-400">
          Responsável: {vistoria.responsavel || 'Não definido'}
        </span>
        <span className="text-xs font-semibold text-cyan-700 transition group-hover:text-cyan-600 dark:text-cyan-300">
          Ver detalhes <span aria-hidden="true">→</span>
        </span>
      </div>
    </button>
  );
}
