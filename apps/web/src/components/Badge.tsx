import type { ReactNode } from 'react';
import { cn } from '@/lib/cn';

export type BadgeTone = 'success' | 'warning' | 'info' | 'danger' | 'neutral' | 'brand';

const BACKGROUND: Record<BadgeTone, string> = {
  success: 'bg-success/15',
  warning: 'bg-warning/20',
  info: 'bg-info/15',
  danger: 'bg-danger/15',
  neutral: 'bg-muted',
  brand: 'bg-brand/15',
};

const DOT: Record<BadgeTone, string> = {
  success: 'bg-success',
  warning: 'bg-warning',
  info: 'bg-info',
  danger: 'bg-danger',
  neutral: 'bg-ink-muted',
  brand: 'bg-brand',
};

interface BadgeProps {
  tone?: BadgeTone;
  children: ReactNode;
  className?: string;
  withDot?: boolean;
}

export function Badge({ tone = 'neutral', children, className, withDot = true }: BadgeProps) {
  return (
    <span
      className={cn(
        'inline-flex items-center gap-1.5 whitespace-nowrap rounded-full px-2.5 py-1 text-xs font-semibold text-ink',
        BACKGROUND[tone],
        className,
      )}
    >
      {withDot && <span className={cn('size-1.5 rounded-full', DOT[tone])} aria-hidden="true" />}
      {children}
    </span>
  );
}
