import { Monitor, Moon, Sun } from 'lucide-react';
import type { ThemeMode } from '@rn-app-template/design-system';
import { useTheme } from '@/theme/ThemeProvider';
import { cn } from '@/lib/cn';

const OPTIONS: Array<{ mode: ThemeMode; label: string; icon: typeof Sun }> = [
  { mode: 'light', label: 'Claro', icon: Sun },
  { mode: 'dark', label: 'Escuro', icon: Moon },
  { mode: 'system', label: 'Sistema', icon: Monitor },
];

export function ThemeSelector({ variant = 'compact' }: { variant?: 'compact' | 'cards' }) {
  const { mode, setMode } = useTheme();

  if (variant === 'cards') {
    return (
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
        {OPTIONS.map(({ mode: option, label, icon: Icon }) => {
          const active = mode === option;
          return (
            <button
              key={option}
              type="button"
              onClick={() => setMode(option)}
              aria-pressed={active}
              className={cn(
                'flex items-center gap-3 rounded-2xl border p-4 text-left transition',
                active
                  ? 'border-brand bg-brand-soft shadow-soft'
                  : 'border-line bg-canvas hover:border-brand/50 hover:bg-muted',
              )}
            >
              <span
                className={cn(
                  'grid size-10 place-items-center rounded-xl',
                  active ? 'bg-brand text-white' : 'bg-muted text-ink-muted',
                )}
              >
                <Icon size={18} />
              </span>
              <span>
                <span className="block text-sm font-bold text-ink">{label}</span>
                <span className="block text-xs text-ink-muted">
                  {option === 'system' ? 'Acompanha o aparelho' : `Sempre ${option === 'light' ? 'claro' : 'escuro'}`}
                </span>
              </span>
            </button>
          );
        })}
      </div>
    );
  }

  return (
    <div
      role="group"
      aria-label="Tema da interface"
      className="flex items-center gap-1 rounded-xl border border-line bg-canvas p-1"
    >
      {OPTIONS.map(({ mode: option, label, icon: Icon }) => {
        const active = mode === option;
        return (
          <button
            key={option}
            type="button"
            onClick={() => setMode(option)}
            title={label}
            aria-label={`Tema ${label.toLowerCase()}`}
            aria-pressed={active}
            className={cn(
              'grid size-8 place-items-center rounded-lg transition',
              active
                ? 'bg-brand text-white shadow-soft'
                : 'text-ink-muted hover:bg-muted hover:text-ink',
            )}
          >
            <Icon size={16} />
          </button>
        );
      })}
    </div>
  );
}
