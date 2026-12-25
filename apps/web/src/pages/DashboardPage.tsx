import {
  ArrowUpRight,
  Check,
  Code,
  DollarSign,
  Download,
  Plus,
  ShoppingBag,
  TrendingUp,
  Users,
} from 'lucide-react';
import {
  apiBaseUrl,
  checklist,
  monthlyGoal,
  recentOrders,
  revenueByMonth,
  stats,
  type OrderStatus,
} from '@/data/demo';
import type { User } from '@/store/auth';
import type { PageId } from '@/types/nav';
import { StatCard } from '@/components/StatCard';
import { RevenueChart } from '@/components/RevenueChart';
import { GoalCard } from '@/components/GoalCard';
import { Badge, type BadgeTone } from '@/components/Badge';
import { formatCurrency, formatDate, initialsFromName } from '@/lib/format';
import { cn } from '@/lib/cn';

interface DashboardPageProps {
  user: User;
  onNavigate: (page: PageId) => void;
}

const STAT_META = [
  { icon: DollarSign, accent: 'brand' as const, sparkline: [18, 22, 20, 26, 24, 30, 28, 36] },
  { icon: ShoppingBag, accent: 'info' as const, sparkline: [12, 15, 14, 18, 17, 21, 24, 22] },
  { icon: Users, accent: 'success' as const, sparkline: [20, 21, 22, 21, 24, 25, 27, 29] },
  { icon: TrendingUp, accent: 'warning' as const, sparkline: [32, 30, 31, 29, 28, 27, 26, 25] },
];

const ORDER_STATUS: Record<OrderStatus, { label: string; tone: BadgeTone }> = {
  pago: { label: 'Pago', tone: 'success' },
  pendente: { label: 'Pendente', tone: 'warning' },
  enviado: { label: 'Enviado', tone: 'info' },
  cancelado: { label: 'Cancelado', tone: 'danger' },
};

const AVATAR_TONES = [
  'bg-brand/15 text-brand',
  'bg-info/15 text-info',
  'bg-success/15 text-success',
  'bg-warning/20 text-amber-600',
];

function exportOrdersCsv() {
  const header = ['Pedido', 'Cliente', 'Item', 'Valor', 'Status', 'Data'];
  const rows = recentOrders.map((order) => [
    order.id,
    order.customer,
    order.item,
    order.amount.toFixed(2).replace('.', ','),
    ORDER_STATUS[order.status].label,
    order.date,
  ]);

  const csv = [header, ...rows]
    .map((row) => row.map((cell) => `"${cell.replace(/"/g, '""')}"`).join(';'))
    .join('\n');

  const blob = new Blob([`\uFEFF${csv}`], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = 'pedidos-demo.csv';
  link.click();
  URL.revokeObjectURL(url);
}

export function DashboardPage({ user, onNavigate }: DashboardPageProps) {
  const firstName = user.name.split(' ')[0];
  const doneSteps = checklist.filter((step) => step.done).length;
  const progress = Math.round((doneSteps / checklist.length) * 100);

  return (
    <div className="space-y-6">
      <header className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-sm font-semibold text-brand">Visão geral</p>
          <h1 className="mt-1 text-2xl font-extrabold tracking-tight text-ink sm:text-3xl">
            Olá, {firstName} 👋
          </h1>
          <p className="mt-1.5 text-sm text-ink-muted">
            Aqui está o que está acontecendo com o seu app hoje.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <button
            type="button"
            onClick={exportOrdersCsv}
            className="inline-flex h-11 items-center gap-2 rounded-xl border border-line bg-surface px-4 text-sm font-bold text-ink transition hover:border-brand/50 hover:text-brand"
          >
            <Download size={16} />
            Exportar CSV
          </button>
          <button
            type="button"
            onClick={() => onNavigate('items')}
            className="inline-flex h-11 items-center gap-2 rounded-xl bg-brand px-4 text-sm font-bold text-white shadow-[0_12px_24px_-12px_var(--app-primary)] transition hover:bg-brand-dark"
          >
            <Plus size={18} />
            Novo item
          </button>
        </div>
      </header>

      <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4" aria-label="Indicadores">
        {stats.map((stat, index) => {
          const meta = STAT_META[index];
          return (
            <StatCard
              key={stat.id}
              label={stat.label}
              value={stat.value}
              change={stat.change}
              hint={stat.hint}
              icon={meta.icon}
              accent={meta.accent}
              sparkline={meta.sparkline}
              className={cn('animate-fade-up', `delay-${index + 1}`)}
            />
          );
        })}
      </section>

      <section className="grid gap-6 xl:grid-cols-[1.65fr_1fr]">
        <div className="animate-fade-up rounded-2xl border border-line bg-card p-6 shadow-soft">
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div>
              <h2 className="text-lg font-bold text-ink">Receita mensal</h2>
              <p className="mt-0.5 text-sm text-ink-muted">
                Acompanhe a evolução da receita ao longo do ano.
              </p>
            </div>
            <div className="flex items-center gap-3">
              <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-ink-muted">
                <span className="size-2 rounded-full bg-brand" />
                Receita
              </span>
              <span className="rounded-lg border border-line bg-canvas px-2.5 py-1 text-xs font-bold text-ink">
                2026
              </span>
            </div>
          </div>
          <RevenueChart data={revenueByMonth} />
        </div>

        <div className="animate-fade-up delay-2">
          <GoalCard {...monthlyGoal} />
        </div>
      </section>

      <section className="grid gap-6 xl:grid-cols-[1.65fr_1fr]">
        <div className="animate-fade-up overflow-hidden rounded-2xl border border-line bg-card shadow-soft">
          <div className="flex items-center justify-between gap-3 px-6 py-5">
            <div>
              <h2 className="text-lg font-bold text-ink">Pedidos recentes</h2>
              <p className="mt-0.5 text-sm text-ink-muted">Últimas movimentações da loja.</p>
            </div>
            <Badge tone="success">Tempo real</Badge>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full min-w-[620px] text-left text-sm">
              <thead className="border-y border-line bg-canvas/60 text-[11px] font-bold uppercase tracking-wider text-ink-muted">
                <tr>
                  <th className="px-6 py-3 font-bold">Cliente</th>
                  <th className="px-4 py-3 font-bold">Item</th>
                  <th className="px-4 py-3 font-bold">Valor</th>
                  <th className="px-4 py-3 font-bold">Status</th>
                  <th className="px-6 py-3 text-right font-bold">Data</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-line-soft">
                {recentOrders.map((order, index) => {
                  const status = ORDER_STATUS[order.status];
                  return (
                    <tr key={order.id} className="transition hover:bg-canvas/70">
                      <td className="px-6 py-3.5">
                        <div className="flex items-center gap-3">
                          <span
                            className={cn(
                              'grid size-9 shrink-0 place-items-center rounded-full text-xs font-extrabold',
                              AVATAR_TONES[index % AVATAR_TONES.length],
                            )}
                          >
                            {initialsFromName(order.customer)}
                          </span>
                          <div className="min-w-0">
                            <p className="truncate font-bold text-ink">{order.customer}</p>
                            <p className="text-xs text-ink-muted">{order.id}</p>
                          </div>
                        </div>
                      </td>
                      <td className="px-4 py-3.5 text-ink-muted">{order.item}</td>
                      <td className="px-4 py-3.5 font-bold whitespace-nowrap text-ink">
                        {formatCurrency(order.amount)}
                      </td>
                      <td className="px-4 py-3.5">
                        <Badge tone={status.tone}>{status.label}</Badge>
                      </td>
                      <td className="px-6 py-3.5 text-right text-xs font-medium whitespace-nowrap text-ink-muted">
                        {formatDate(order.date)}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>

        <div className="flex flex-col gap-6">
          <section className="animate-fade-up delay-2 rounded-2xl border border-line bg-card p-6 shadow-soft">
            <div className="flex items-start justify-between gap-3">
              <div>
                <h2 className="text-lg font-bold text-ink">Checklist do template</h2>
                <p className="mt-0.5 text-sm text-ink-muted">
                  {doneSteps} de {checklist.length} passos concluídos
                </p>
              </div>
              <span className="rounded-xl bg-brand/12 px-2.5 py-1 text-xs font-extrabold text-brand">
                {progress}%
              </span>
            </div>

            <div className="mt-4 h-2 overflow-hidden rounded-full bg-muted">
              <div
                className="h-full rounded-full bg-gradient-to-r from-brand to-amber-400 transition-all duration-700"
                style={{ width: `${progress}%` }}
              />
            </div>

            <ul className="mt-5 space-y-4">
              {checklist.map((step, index) => (
                <li key={step.title} className="flex gap-3">
                  <span
                    className={cn(
                      'mt-0.5 grid size-6 shrink-0 place-items-center rounded-full text-[11px] font-extrabold',
                      step.done
                        ? 'bg-success/15 text-success'
                        : 'border border-line bg-canvas text-ink-muted',
                    )}
                  >
                    {step.done ? <Check size={13} strokeWidth={3} /> : index + 1}
                  </span>
                  <div>
                    <p
                      className={cn(
                        'text-sm font-bold',
                        step.done ? 'text-ink-muted line-through' : 'text-ink',
                      )}
                    >
                      {step.title}
                    </p>
                    <p className="mt-0.5 text-xs leading-relaxed text-ink-muted">
                      {step.description}
                    </p>
                  </div>
                </li>
              ))}
            </ul>
          </section>

          <section className="animate-fade-up delay-3 relative overflow-hidden rounded-2xl bg-gradient-to-br from-[#0B1F3B] via-[#102744] to-[#07172D] p-6 text-white shadow-card">
            <div className="pointer-events-none absolute -right-10 -top-10 size-36 rounded-full bg-brand/30 blur-3xl" />
            <span className="relative grid size-10 place-items-center rounded-xl bg-white/10 text-orange-300">
              <Code size={19} />
            </span>
            <h2 className="relative mt-4 text-lg font-bold">Pronto para integrar</h2>
            <p className="relative mt-1.5 text-sm leading-relaxed text-slate-300">
              O cliente HTTP já envia o token e trata erros. Configure a URL da API no{' '}
              <code className="rounded bg-white/10 px-1.5 py-0.5 font-mono text-xs">.env</code>.
            </p>
            <div className="relative mt-4 flex items-center gap-2 rounded-xl border border-white/10 bg-white/[0.06] px-3 py-2.5 font-mono text-xs text-slate-200">
              <span className="size-1.5 shrink-0 rounded-full bg-success" />
              <span className="truncate">{apiBaseUrl}</span>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('settings')}
              className="relative mt-4 inline-flex items-center gap-1.5 text-sm font-bold text-orange-300 transition hover:text-orange-200"
            >
              Ver configurações
              <ArrowUpRight size={16} />
            </button>
          </section>
        </div>
      </section>
    </div>
  );
}
