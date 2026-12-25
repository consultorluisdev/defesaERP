import { ArrowUpRight, CircleDollarSign, ShoppingBag, TrendingUp } from 'lucide-react';
import { catalogItems, channelShare, revenueByMonth } from '@/data/demo';
import { Badge } from '@/components/Badge';
import { RevenueChart } from '@/components/RevenueChart';
import { formatCurrency } from '@/lib/format';

const RADIUS = 44;
const CIRCUMFERENCE = 2 * Math.PI * RADIUS;

export function ReportsPage() {
  const sortedItems = [...catalogItems].sort((a, b) => b.sales - a.sales).slice(0, 5);
  const maxSales = sortedItems[0]?.sales ?? 1;

  let accumulated = 0;
  const segments = channelShare.map((channel) => {
    const length = (channel.value / 100) * CIRCUMFERENCE;
    const segment = { ...channel, length, offset: accumulated };
    accumulated += length;
    return segment;
  });

  return (
    <div className="space-y-6">
      <header className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-sm font-semibold text-brand">Análises</p>
          <h1 className="mt-1 text-2xl font-extrabold tracking-tight text-ink sm:text-3xl">
            Relatórios
          </h1>
          <p className="mt-1.5 text-sm text-ink-muted">
            Indicadores de demonstração para você trocar pelos dados da sua API.
          </p>
        </div>
        <Badge tone="brand">Dados de demonstração</Badge>
      </header>

      <section className="grid gap-4 sm:grid-cols-3">
        <div className="rounded-2xl border border-line bg-card p-5 shadow-soft">
          <div className="flex items-center justify-between">
            <p className="text-sm font-medium text-ink-muted">Receita no mês</p>
            <span className="grid size-9 place-items-center rounded-xl bg-brand/12 text-brand">
              <CircleDollarSign size={18} />
            </span>
          </div>
          <p className="mt-3 text-2xl font-extrabold tracking-tight text-ink">R$ 48.250</p>
          <p className="mt-1 text-xs font-semibold text-success">+12,4% vs. novembro</p>
        </div>
        <div className="rounded-2xl border border-line bg-card p-5 shadow-soft">
          <div className="flex items-center justify-between">
            <p className="text-sm font-medium text-ink-muted">Pedidos no mês</p>
            <span className="grid size-9 place-items-center rounded-xl bg-info/12 text-info">
              <ShoppingBag size={18} />
            </span>
          </div>
          <p className="mt-3 text-2xl font-extrabold tracking-tight text-ink">1.284</p>
          <p className="mt-1 text-xs font-semibold text-success">+8,1% vs. novembro</p>
        </div>
        <div className="rounded-2xl border border-line bg-card p-5 shadow-soft">
          <div className="flex items-center justify-between">
            <p className="text-sm font-medium text-ink-muted">Ticket médio</p>
            <span className="grid size-9 place-items-center rounded-xl bg-success/15 text-success">
              <TrendingUp size={18} />
            </span>
          </div>
          <p className="mt-3 text-2xl font-extrabold tracking-tight text-ink">R$ 37,58</p>
          <p className="mt-1 text-xs font-semibold text-success">+3,2% vs. novembro</p>
        </div>
      </section>

      <section className="grid gap-6 xl:grid-cols-[1.6fr_1fr]">
        <div className="rounded-2xl border border-line bg-card p-6 shadow-soft">
          <h2 className="text-lg font-bold text-ink">Receita mensal</h2>
          <p className="mt-0.5 text-sm text-ink-muted">Evolução ao longo de 2026.</p>
          <RevenueChart data={revenueByMonth} />
        </div>

        <div className="rounded-2xl border border-line bg-card p-6 shadow-soft">
          <h2 className="text-lg font-bold text-ink">Canais de acesso</h2>
          <p className="mt-0.5 text-sm text-ink-muted">Distribuição das sessões do app.</p>

          <div className="mt-6 flex items-center justify-center">
            <div className="relative grid size-48 place-items-center">
              <svg viewBox="0 0 120 120" className="size-48 -rotate-90">
                <circle
                  cx="60"
                  cy="60"
                  r={RADIUS}
                  fill="none"
                  stroke="var(--app-muted)"
                  strokeWidth="16"
                />
                {segments.map((segment) => (
                  <circle
                    key={segment.label}
                    cx="60"
                    cy="60"
                    r={RADIUS}
                    fill="none"
                    stroke={segment.color}
                    strokeWidth="16"
                    strokeDasharray={`${segment.length} ${CIRCUMFERENCE - segment.length}`}
                    strokeDashoffset={-segment.offset}
                  />
                ))}
              </svg>
              <div className="absolute text-center">
                <span className="block text-3xl font-extrabold tracking-tight text-ink">100%</span>
                <span className="text-xs font-medium text-ink-muted">das sessões</span>
              </div>
            </div>
          </div>

          <ul className="mt-6 space-y-3">
            {channelShare.map((channel) => (
              <li key={channel.label} className="flex items-center justify-between gap-3 text-sm">
                <span className="flex items-center gap-2.5 font-semibold text-ink">
                  <span
                    className="size-2.5 rounded-full"
                    style={{ backgroundColor: channel.color }}
                  />
                  {channel.label}
                </span>
                <span className="font-extrabold text-ink">{channel.value}%</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="grid gap-6 xl:grid-cols-[1.6fr_1fr]">
        <div className="overflow-hidden rounded-2xl border border-line bg-card shadow-soft">
          <div className="px-6 py-5">
            <h2 className="text-lg font-bold text-ink">Itens mais vendidos</h2>
            <p className="mt-0.5 text-sm text-ink-muted">Top 5 por número de vendas.</p>
          </div>
          <ul className="divide-y divide-line-soft border-t border-line">
            {sortedItems.map((item, index) => (
              <li key={item.id} className="flex items-center gap-4 px-6 py-4">
                <span className="grid size-8 shrink-0 place-items-center rounded-lg bg-muted text-xs font-extrabold text-ink-muted">
                  {index + 1}
                </span>
                <div className="min-w-0 flex-1">
                  <div className="flex items-center justify-between gap-3">
                    <p className="truncate text-sm font-bold text-ink">{item.name}</p>
                    <span className="text-sm font-extrabold text-ink">{item.sales}</span>
                  </div>
                  <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-muted">
                    <div
                      className="h-full rounded-full bg-brand"
                      style={{ width: `${(item.sales / maxSales) * 100}%` }}
                    />
                  </div>
                </div>
                <span className="hidden w-24 text-right text-sm font-semibold text-ink-muted sm:block">
                  {formatCurrency(item.price)}
                </span>
              </li>
            ))}
          </ul>
        </div>

        <div className="rounded-2xl border border-line bg-card p-6 shadow-soft">
          <h2 className="text-lg font-bold text-ink">Insights</h2>
          <p className="mt-0.5 text-sm text-ink-muted">Sugestões geradas para o template.</p>
          <ul className="mt-5 space-y-4">
            <li className="rounded-xl bg-canvas p-4">
              <p className="text-sm font-bold text-ink">Mobile lidera os acessos</p>
              <p className="mt-1 text-xs leading-relaxed text-ink-muted">
                Mais da metade das sessões vem do app Expo. Priorize as telas mobile primeiro.
              </p>
            </li>
            <li className="rounded-xl bg-canvas p-4">
              <p className="text-sm font-bold text-ink">Dezembro é o melhor mês</p>
              <p className="mt-1 text-xs leading-relaxed text-ink-muted">
                A receita cresceu 125% desde janeiro. Use os dados reais da sua API aqui.
              </p>
            </li>
            <li className="rounded-xl bg-canvas p-4">
              <p className="text-sm font-bold text-ink">Próximo passo</p>
              <p className="mt-1 text-xs leading-relaxed text-ink-muted">
                Troque <code className="font-mono text-[11px]">src/data/demo.ts</code> pelos services
                em <code className="font-mono text-[11px]">src/services/api.ts</code>.
              </p>
            </li>
          </ul>
          <a
            href="https://github.com/consultorluisdev/rn-app-template#readme"
            target="_blank"
            rel="noreferrer"
            className="mt-5 inline-flex items-center gap-1.5 text-sm font-bold text-brand transition hover:text-brand-dark"
          >
            Ver documentação do template
            <ArrowUpRight size={16} />
          </a>
        </div>
      </section>
    </div>
  );
}
