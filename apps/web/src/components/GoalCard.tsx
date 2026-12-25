import { Target } from 'lucide-react';
import { formatCurrency } from '@/lib/format';

interface GoalCardProps {
  label: string;
  current: number;
  target: number;
}

export function GoalCard({ label, current, target }: GoalCardProps) {
  const percent = Math.min(Math.round((current / target) * 100), 100);
  const radius = 52;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (percent / 100) * circumference;
  const remaining = Math.max(target - current, 0);

  return (
    <section className="flex flex-col rounded-2xl border border-line bg-card p-6 shadow-soft">
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="text-xs font-bold uppercase tracking-wider text-brand">Meta</p>
          <h2 className="mt-1 text-lg font-bold text-ink">{label}</h2>
        </div>
        <span className="grid size-10 place-items-center rounded-xl bg-brand/12 text-brand">
          <Target size={20} />
        </span>
      </div>

      <div className="mt-6 flex flex-1 flex-col items-center justify-center">
        <div className="relative grid size-40 place-items-center">
          <svg viewBox="0 0 128 128" className="size-40 -rotate-90">
            <circle
              cx="64"
              cy="64"
              r={radius}
              fill="none"
              stroke="var(--app-muted)"
              strokeWidth="12"
            />
            <circle
              cx="64"
              cy="64"
              r={radius}
              fill="none"
              stroke="url(#goal-gradient)"
              strokeWidth="12"
              strokeLinecap="round"
              strokeDasharray={circumference}
              strokeDashoffset={offset}
              className="transition-[stroke-dashoffset] duration-700 ease-out"
            />
            <defs>
              <linearGradient id="goal-gradient" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#FF9A3D" />
                <stop offset="100%" stopColor="#FF8000" />
              </linearGradient>
            </defs>
          </svg>
          <div className="absolute text-center">
            <span className="block text-3xl font-extrabold tracking-tight text-ink">{percent}%</span>
            <span className="text-xs font-medium text-ink-muted">alcançado</span>
          </div>
        </div>

        <div className="mt-6 w-full rounded-xl bg-muted p-4 text-center">
          <p className="text-sm font-bold text-ink">{formatCurrency(current)}</p>
          <p className="mt-0.5 text-xs text-ink-muted">
            de {formatCurrency(target)} · faltam {formatCurrency(remaining)}
          </p>
        </div>
      </div>
    </section>
  );
}
