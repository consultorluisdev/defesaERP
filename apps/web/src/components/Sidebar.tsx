import { BarChart3, LayoutDashboard, LogOut, Package, Settings, Sparkles, X } from 'lucide-react';
import type { User } from '@/store/auth';
import type { PageId } from '@/types/nav';
import { Brand } from './Brand';
import { cn } from '@/lib/cn';
import { initialsFromName } from '@/lib/format';

interface SidebarProps {
  active: PageId;
  open: boolean;
  user: User;
  onNavigate: (page: PageId) => void;
  onClose: () => void;
  onLogout: () => void;
}

const SECTIONS: Array<{
  label: string;
  items: Array<{ id: PageId; label: string; icon: typeof LayoutDashboard }>;
}> = [
  {
    label: 'Menu',
    items: [
      { id: 'dashboard', label: 'Visão geral', icon: LayoutDashboard },
      { id: 'items', label: 'Itens', icon: Package },
      { id: 'reports', label: 'Relatórios', icon: BarChart3 },
    ],
  },
  {
    label: 'Sistema',
    items: [{ id: 'settings', label: 'Configurações', icon: Settings }],
  },
];

export function Sidebar({ active, open, user, onNavigate, onClose, onLogout }: SidebarProps) {
  return (
    <>
      {open && (
        <button
          type="button"
          aria-label="Fechar menu"
          onClick={onClose}
          className="fixed inset-0 z-30 bg-slate-950/50 backdrop-blur-sm lg:hidden"
        />
      )}

      <aside
        className={cn(
          'fixed inset-y-0 left-0 z-40 flex w-72 flex-col border-r border-line bg-surface transition-transform duration-300 ease-out lg:translate-x-0',
          open ? 'translate-x-0' : '-translate-x-full',
        )}
      >
        <div className="flex h-20 items-center justify-between px-6">
          <Brand size="sm" />
          <button
            type="button"
            onClick={onClose}
            aria-label="Fechar menu"
            className="grid size-9 place-items-center rounded-xl text-ink-muted transition hover:bg-muted hover:text-ink lg:hidden"
          >
            <X size={18} />
          </button>
        </div>

        <nav className="flex-1 space-y-7 overflow-y-auto px-4 py-4" aria-label="Navegação principal">
          {SECTIONS.map((section) => (
            <div key={section.label}>
              <p className="px-3 text-[11px] font-bold uppercase tracking-widest text-ink-muted">
                {section.label}
              </p>
              <div className="mt-2 space-y-1">
                {section.items.map(({ id, label, icon: Icon }) => {
                  const isActive = active === id;
                  return (
                    <button
                      key={id}
                      type="button"
                      onClick={() => {
                        onNavigate(id);
                        onClose();
                      }}
                      aria-current={isActive ? 'page' : undefined}
                      className={cn(
                        'group flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-semibold transition',
                        isActive
                          ? 'bg-brand/12 text-brand'
                          : 'text-ink-muted hover:bg-muted hover:text-ink',
                      )}
                    >
                      <span
                        className={cn(
                          'grid size-8 place-items-center rounded-lg transition',
                          isActive
                            ? 'bg-brand text-white shadow-[0_6px_14px_-6px_var(--app-primary)]'
                            : 'bg-muted text-ink-muted group-hover:text-ink',
                        )}
                      >
                        <Icon size={17} />
                      </span>
                      {label}
                      {isActive && <span className="ml-auto size-1.5 rounded-full bg-brand" />}
                    </button>
                  );
                })}
              </div>
            </div>
          ))}
        </nav>

        <div className="space-y-4 p-4">
          <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-[#0B1F3B] via-[#102744] to-[#07172D] p-4 text-white">
            <div className="pointer-events-none absolute -right-8 -top-8 size-28 rounded-full bg-brand/30 blur-2xl" />
            <span className="relative grid size-9 place-items-center rounded-xl bg-white/10 text-orange-300">
              <Sparkles size={17} />
            </span>
            <p className="relative mt-3 text-sm font-bold">Template pronto</p>
            <p className="relative mt-1 text-xs leading-relaxed text-slate-300">
              Personalize a identidade e conecte a sua API para começar.
            </p>
          </div>

          <div className="flex items-center gap-3 rounded-2xl border border-line bg-canvas p-3">
            <span className="grid size-10 shrink-0 place-items-center rounded-full bg-brand/15 text-sm font-extrabold text-brand">
              {initialsFromName(user.name)}
            </span>
            <div className="min-w-0 flex-1">
              <p className="truncate text-sm font-bold text-ink">{user.name}</p>
              <p className="truncate text-xs text-ink-muted">{user.role}</p>
            </div>
            <button
              type="button"
              onClick={onLogout}
              title="Sair"
              aria-label="Sair da conta"
              className="grid size-9 shrink-0 place-items-center rounded-xl text-ink-muted transition hover:bg-danger/10 hover:text-danger"
            >
              <LogOut size={17} />
            </button>
          </div>
        </div>
      </aside>
    </>
  );
}
