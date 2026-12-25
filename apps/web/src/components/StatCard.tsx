import type { LucideIcon } from 'lucide-react';
import { TrendingDown, TrendingUp } from 'lucide-react';
import { Sparkline } from './Sparkline';
import { formatPercent } from '@/lib/format';
import { cn } from '@/lib/cn';

type StatAccent = 'brand' | 'info' | 'success' | 'warning';

const ACCENT_ICON: Record<StatAccent, string> = {
  brand: 'bg-brand/12 text-brand',
  info: 'bg-info/12 text-info',
  success: 'bg-success/15 text-success',
  warning: 'bg-warning/20 text-warning',
};

const ACCENT_STROKE: Record<StatAccent, string> = {
  brand: 'var(--app-primary)',
  info: 'var(--app-info)',
  success: 'var(--app-success)',
  warning: 'var(--app-warning)',
};

interface StatCardProps {
  label: string;
  value: string;
  change: number;
  hint: string;
  icon: LucideIcon;
  accent: StatAccent;
  sparkline: number[];
  className?: string;
}

export function StatCard({
  label,
  value,
  change,
  hint,
  icon: Icon,
  accent,
  sparkline,
  className,
}: StatCardProps) {
  const positive = change >= 0;
  const TrendIcon = positive ? TrendingUp : TrendingDown;

  return (
    <article
      className={cn(
        'group rounded-2xl border border-line bg-card p-5 shadow-soft transition duration-200 hover:-translate-y-0.5 hover:shadow-card',
        className,
      )}
    >
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0">
          <p className="text-sm font-medium text-ink-muted">{label}</p>
          <p className="mt-2 truncate text-2xl font-extrabold tracking-tight text-ink">{value}</p>
        </div>
        <span className={cn('grid size-11 shrink-0 place-items-center rounded-xl', ACCENT_ICON[accent])}>
          <Icon size={20} />
        </span>
      </div>

      <div className="mt-4 flex items-end justify-between gap-3">
        <div className="flex items-center gap-2 text-xs">
          <span
            className={cn(
              'inline-flex items-center gap-1 rounded-full px-2 py-0.5 font-bold',
              positive ? 'bg-success/15 text-success' : 'bg-danger/15 text-danger',
            )}
          >
            <TrendIcon size={12} />
            {formatPercent(change)}
          </span>
          <span className="hidden text-ink-muted sm:inline">{hint}</span>
        </div>
        <Sparkline values={sparkline} color={ACCENT_STROKE[accent]} className="h-8 w-20 shrink-0" />
      </div>
    </article>
  );
}
