import { APP_BRAND } from '@/config/app';
import { cn } from '@/lib/cn';

interface BrandProps {
  size?: 'sm' | 'md' | 'lg';
  tone?: 'default' | 'light';
  className?: string;
}

const MARK_SIZES = {
  sm: 'size-8',
  md: 'size-10',
  lg: 'size-12',
} as const;

const TEXT_SIZES = {
  sm: 'text-base',
  md: 'text-xl',
  lg: 'text-2xl',
} as const;

export function Brand({ size = 'md', tone = 'default', className }: BrandProps) {
  return (
    <div className={cn('inline-flex items-center gap-2.5', className)}>
      <BrandMark className={MARK_SIZES[size]} />
      <span
        className={cn(
          'font-extrabold tracking-tight',
          TEXT_SIZES[size],
          tone === 'light' ? 'text-white' : 'text-ink',
        )}
      >
        {APP_BRAND.left}
        <span className="text-brand">{APP_BRAND.right}</span>
      </span>
    </div>
  );
}

export function BrandMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 64 64" className={cn('shrink-0', className)} aria-hidden="true">
      <defs>
        <linearGradient id="brand-mark-gradient" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#FF9A3D" />
          <stop offset="1" stopColor="#EA580C" />
        </linearGradient>
      </defs>
      <rect width="64" height="64" rx="18" fill="#0B1F3B" />
      <rect x="8" y="8" width="48" height="48" rx="14" fill="url(#brand-mark-gradient)" />
      <path d="M19 44V20h7l6 10 6-10h7v24h-7V31l-6 9-6-9v13z" fill="#fff" />
    </svg>
  );
}
