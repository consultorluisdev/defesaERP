import { Bell, Menu, Search } from 'lucide-react';
import type { User } from '@/store/auth';
import type { PageId } from '@/types/nav';
import { PAGE_TITLES } from '@/types/nav';
import { ThemeSelector } from './ThemeSelector';
import { initialsFromName } from '@/lib/format';

interface TopbarProps {
  currentPage: PageId;
  user: User;
  onOpenMenu: () => void;
}

export function Topbar({ currentPage, user, onOpenMenu }: TopbarProps) {
  return (
    <header className="sticky top-0 z-20 flex h-20 items-center gap-3 border-b border-line bg-surface/85 px-4 backdrop-blur-xl sm:px-6 lg:px-8">
      <button
        type="button"
        onClick={onOpenMenu}
        aria-label="Abrir menu"
        className="grid size-10 shrink-0 place-items-center rounded-xl border border-line bg-canvas text-ink transition hover:border-brand/50 lg:hidden"
      >
        <Menu size={19} />
      </button>

      <div className="min-w-0">
        <p className="text-[11px] font-bold uppercase tracking-widest text-ink-muted">Painel</p>
        <p className="truncate text-sm font-bold text-ink">{PAGE_TITLES[currentPage]}</p>
      </div>

      <div className="ml-auto flex items-center gap-2 sm:gap-3">
        <label className="relative hidden md:block">
          <span className="sr-only">Buscar</span>
          <Search
            size={16}
            className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-ink-muted"
          />
          <input
            type="search"
            placeholder="Buscar no painel..."
            className="h-10 w-52 rounded-xl border border-line bg-canvas pl-9 pr-3 text-sm text-ink outline-none transition placeholder:text-ink-muted focus:border-brand focus:ring-2 focus:ring-brand/20 lg:w-64"
          />
        </label>

        <ThemeSelector />

        <button
          type="button"
          aria-label="Notificações"
          className="relative grid size-10 place-items-center rounded-xl border border-line bg-canvas text-ink-muted transition hover:border-brand/50 hover:text-ink"
        >
          <Bell size={18} />
          <span className="absolute right-2.5 top-2.5 size-2 rounded-full bg-brand ring-2 ring-surface" />
        </button>

        <div className="hidden items-center gap-2.5 rounded-xl border border-line bg-canvas py-1.5 pl-1.5 pr-3 sm:flex">
          <span className="grid size-8 place-items-center rounded-lg bg-brand/15 text-xs font-extrabold text-brand">
            {initialsFromName(user.name)}
          </span>
          <span className="max-w-28 truncate text-xs font-bold text-ink">{user.name.split(' ')[0]}</span>
        </div>
      </div>
    </header>
  );
}
