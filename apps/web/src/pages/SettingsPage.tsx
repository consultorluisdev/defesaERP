import { Check, Info, LogOut, Mail, Palette, Server, ShieldCheck, User } from 'lucide-react';
import { APP_NAME, APP_TAGLINE, APP_VERSION } from '@/config/app';
import { apiBaseUrl } from '@/data/demo';
import type { User as UserModel } from '@/store/auth';
import { Badge } from '@/components/Badge';
import { ThemeSelector } from '@/components/ThemeSelector';
import { initialsFromName } from '@/lib/format';

interface SettingsPageProps {
  user: UserModel;
  onLogout: () => void;
}

const STACK = [
  'Expo SDK 58',
  'React Native 0.88',
  'React 19',
  'TypeScript 6',
  'Vite 8',
  'Tailwind CSS 4',
  'Zustand 5',
];

export function SettingsPage({ user, onLogout }: SettingsPageProps) {
  return (
    <div className="space-y-6">
      <header>
        <p className="text-sm font-semibold text-brand">Preferências</p>
        <h1 className="mt-1 text-2xl font-extrabold tracking-tight text-ink sm:text-3xl">
          Configurações
        </h1>
        <p className="mt-1.5 text-sm text-ink-muted">
          Aparência, conta e integração — tudo em um só lugar.
        </p>
      </header>

      <section className="rounded-2xl border border-line bg-card p-6 shadow-soft">
        <div className="flex items-start gap-3">
          <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-brand/12 text-brand">
            <Palette size={19} />
          </span>
          <div>
            <h2 className="text-lg font-bold text-ink">Aparência</h2>
            <p className="mt-0.5 text-sm text-ink-muted">
              O tema é salvo em <code className="font-mono text-xs">localStorage</code> com a mesma
              chave do mobile (<code className="font-mono text-xs">app-theme</code>).
            </p>
          </div>
        </div>
        <div className="mt-5">
          <ThemeSelector variant="cards" />
        </div>
      </section>

      <div className="grid gap-6 lg:grid-cols-2">
        <section className="rounded-2xl border border-line bg-card p-6 shadow-soft">
          <div className="flex items-center justify-between gap-3">
            <h2 className="text-lg font-bold text-ink">Conta</h2>
            <Badge tone="success">Sessão demo</Badge>
          </div>

          <div className="mt-5 flex items-center gap-4">
            <span className="grid size-16 shrink-0 place-items-center rounded-2xl bg-gradient-to-br from-brand to-brand-dark text-xl font-extrabold text-white shadow-[0_12px_24px_-12px_var(--app-primary)]">
              {initialsFromName(user.name)}
            </span>
            <div className="min-w-0">
              <p className="truncate text-lg font-extrabold text-ink">{user.name}</p>
              <p className="truncate text-sm text-ink-muted">{user.role}</p>
            </div>
          </div>

          <dl className="mt-6 space-y-3">
            <div className="flex items-center gap-3 rounded-xl bg-canvas px-3.5 py-3">
              <User size={16} className="shrink-0 text-ink-muted" />
              <dt className="w-16 shrink-0 text-xs font-bold uppercase tracking-wide text-ink-muted">
                Nome
              </dt>
              <dd className="truncate text-sm font-semibold text-ink">{user.name}</dd>
            </div>
            <div className="flex items-center gap-3 rounded-xl bg-canvas px-3.5 py-3">
              <Mail size={16} className="shrink-0 text-ink-muted" />
              <dt className="w-16 shrink-0 text-xs font-bold uppercase tracking-wide text-ink-muted">
                E-mail
              </dt>
              <dd className="truncate text-sm font-semibold text-ink">{user.email}</dd>
            </div>
            <div className="flex items-center gap-3 rounded-xl bg-canvas px-3.5 py-3">
              <ShieldCheck size={16} className="shrink-0 text-ink-muted" />
              <dt className="w-16 shrink-0 text-xs font-bold uppercase tracking-wide text-ink-muted">
                Função
              </dt>
              <dd className="truncate text-sm font-semibold text-ink">{user.role}</dd>
            </div>
          </dl>

          <button
            type="button"
            onClick={onLogout}
            className="mt-6 inline-flex h-11 items-center gap-2 rounded-xl border border-danger/25 bg-danger/10 px-4 text-sm font-bold text-danger transition hover:bg-danger/15"
          >
            <LogOut size={16} />
            Sair da conta
          </button>
        </section>

        <div className="flex flex-col gap-6">
          <section className="rounded-2xl border border-line bg-card p-6 shadow-soft">
            <div className="flex items-start gap-3">
              <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-info/12 text-info">
                <Server size={19} />
              </span>
              <div className="min-w-0 flex-1">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h2 className="text-lg font-bold text-ink">API</h2>
                  <Badge tone="success">Configurada</Badge>
                </div>
                <p className="mt-0.5 text-sm text-ink-muted">
                  Definida em <code className="font-mono text-xs">VITE_API_URL</code>.
                </p>
              </div>
            </div>

            <div className="mt-5 rounded-xl border border-line bg-canvas p-4 font-mono text-xs leading-6 text-ink-muted">
              <p>
                <span className="text-brand">#</span> apps/web/.env
              </p>
              <p className="text-ink">VITE_API_URL={apiBaseUrl}</p>
            </div>

            <p className="mt-4 text-xs leading-relaxed text-ink-muted">
              O cliente em <code className="font-mono">src/services/api.ts</code> já envia o token
              Bearer, trata erros com <code className="font-mono">ApiError</code> e usa a mesma
              estrutura do app mobile.
            </p>
          </section>

          <section className="rounded-2xl border border-line bg-card p-6 shadow-soft">
            <div className="flex items-start gap-3">
              <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-success/15 text-success">
                <Info size={19} />
              </span>
              <div>
                <h2 className="text-lg font-bold text-ink">Sobre</h2>
                <p className="mt-0.5 text-sm text-ink-muted">
                  {APP_NAME} · versão {APP_VERSION}
                </p>
              </div>
            </div>

            <p className="mt-4 text-sm text-ink-muted">{APP_TAGLINE}</p>

            <div className="mt-4 flex flex-wrap gap-2">
              {STACK.map((tech) => (
                <span
                  key={tech}
                  className="inline-flex items-center gap-1.5 rounded-lg bg-muted px-2.5 py-1 text-xs font-semibold text-ink"
                >
                  <Check size={12} className="text-success" />
                  {tech}
                </span>
              ))}
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}
