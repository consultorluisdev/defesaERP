import type { MonthlyRevenue } from '@/data/demo';
import { formatCompactCurrency } from '@/lib/format';
import { cn } from '@/lib/cn';

interface RevenueChartProps {
  data: MonthlyRevenue[];
}

export function RevenueChart({ data }: RevenueChartProps) {
  const max = Math.max(...data.map((entry) => entry.value));
  const step = 10000;
  const top = Math.ceil(max / step) * step;
  const gridLines = Array.from({ length: 5 }, (_, index) => top - index * (top / 4));

  return (
    <div className="relative mt-6">
      <div className="pointer-events-none absolute inset-0 bottom-7 flex flex-col justify-between pl-0">
        {gridLines.map((value) => (
          <div key={value} className="flex items-center gap-3">
            <span className="w-9 shrink-0 text-right text-[10px] font-medium text-ink-muted">
              {value === 0 ? '0' : `${Math.round(value / 1000)}k`}
            </span>
            <span className="h-px flex-1 bg-line" />
          </div>
        ))}
      </div>

      <div className="relative flex h-64 items-end gap-2 pl-12 sm:gap-3">
        {data.map((entry, index) => {
          const height = Math.max((entry.value / top) * 100, 4);
          const isLast = index === data.length - 1;
          return (
            <div
              key={entry.month}
              className="group flex h-full flex-1 flex-col items-center justify-end gap-2"
              title={`${entry.month}: ${formatCompactCurrency(entry.value)}`}
            >
              <span
                className={cn(
                  'pointer-events-none mb-1 whitespace-nowrap rounded-lg bg-ink px-2 py-1 text-[10px] font-bold text-canvas opacity-0 shadow-float transition group-hover:opacity-100',
                  isLast && 'opacity-100',
                )}
              >
                {formatCompactCurrency(entry.value)}
              </span>
              <div className="relative flex w-full flex-1 items-end justify-center">
                <div
                  className={cn(
                    'w-full max-w-9 rounded-t-lg transition-all duration-300',
                    isLast
                      ? 'bg-gradient-to-t from-brand-dark to-brand shadow-[0_8px_20px_-8px_var(--app-primary)]'
                      : 'bg-brand/20 group-hover:bg-brand/45',
                  )}
                  style={{ height: `${height}%` }}
                />
              </div>
              <span
                className={cn(
                  'text-[11px] font-semibold',
                  isLast ? 'text-ink' : 'text-ink-muted',
                )}
              >
                {entry.month}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
}
