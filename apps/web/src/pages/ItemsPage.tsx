import { useState } from 'react';
import { ArrowUpRight, Package, Plus, Search, X } from 'lucide-react';
import { catalogItems, type ItemStatus } from '@/data/demo';
import { Badge, type BadgeTone } from '@/components/Badge';
import { formatCurrency } from '@/lib/format';
import { cn } from '@/lib/cn';

const STATUS: Record<ItemStatus, { label: string; tone: BadgeTone }> = {
  ativo: { label: 'Ativo', tone: 'success' },
  baixo: { label: 'Estoque baixo', tone: 'warning' },
  esgotado: { label: 'Esgotado', tone: 'danger' },
};

const SUMMARY = [
  { label: 'Total de itens', key: 'total' },
  { label: 'Ativos', key: 'ativo' },
  { label: 'Estoque baixo', key: 'baixo' },
  { label: 'Esgotados', key: 'esgotado' },
] as const;

export function ItemsPage() {
  const [query, setQuery] = useState('');
  const [showNotice, setShowNotice] = useState(false);

  const normalizedQuery = query.trim().toLowerCase();
  const filteredItems = catalogItems.filter((item) =>
    `${item.name} ${item.category} ${item.id}`.toLowerCase().includes(normalizedQuery),
  );

  const maxSales = Math.max(...catalogItems.map((item) => item.sales));
  const maxStock = Math.max(...catalogItems.map((item) => item.stock));

  function countFor(key: (typeof SUMMARY)[number]['key']): number {
    if (key === 'total') return catalogItems.length;
    return catalogItems.filter((item) => item.status === key).length;
  }

  return (
    <div className="space-y-6">
      <header className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-sm font-semibold text-brand">Catálogo</p>
          <h1 className="mt-1 text-2xl font-extrabold tracking-tight text-ink sm:text-3xl">Itens</h1>
          <p className="mt-1.5 text-sm text-ink-muted">
            Exemplo de listagem com busca, status e indicadores — troque pelos seus dados.
          </p>
        </div>
        <button
          type="button"
          onClick={() => setShowNotice(true)}
          className="inline-flex h-11 items-center justify-center gap-2 rounded-xl bg-brand px-4 text-sm font-bold text-white shadow-[0_12px_24px_-12px_var(--app-primary)] transition hover:bg-brand-dark"
        >
          <Plus size={18} />
          Novo item
        </button>
      </header>

      {showNotice && (
        <div className="flex items-center justify-between gap-3 rounded-xl border border-brand/25 bg-brand/10 px-4 py-3 text-sm font-medium text-ink">
          <span>
            Ação de demonstração: conecte o botão “Novo item” ao seu formulário ou endpoint.
          </span>
          <button
            type="button"
            onClick={() => setShowNotice(false)}
            aria-label="Fechar aviso"
            className="grid size-8 shrink-0 place-items-center rounded-lg text-ink-muted transition hover:bg-surface hover:text-ink"
          >
            <X size={16} />
          </button>
        </div>
      )}

      <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {SUMMARY.map((item) => (
          <div key={item.key} className="rounded-2xl border border-line bg-card p-5 shadow-soft">
            <p className="text-sm font-medium text-ink-muted">{item.label}</p>
            <p className="mt-1.5 text-3xl font-extrabold tracking-tight text-ink">
              {countFor(item.key)}
            </p>
          </div>
        ))}
      </section>

      <section className="overflow-hidden rounded-2xl border border-line bg-card shadow-soft">
        <div className="flex flex-col gap-3 border-b border-line px-6 py-5 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2 className="text-lg font-bold text-ink">Todos os itens</h2>
            <p className="mt-0.5 text-sm text-ink-muted">
              {filteredItems.length} {filteredItems.length === 1 ? 'resultado' : 'resultados'}
            </p>
          </div>
          <label className="relative block w-full sm:w-72">
            <span className="sr-only">Buscar itens</span>
            <Search
              size={16}
              className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-ink-muted"
            />
            <input
              type="search"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Buscar por nome, categoria ou ID..."
              className="h-10 w-full rounded-xl border border-line bg-canvas pl-9 pr-3 text-sm text-ink outline-none transition placeholder:text-ink-muted focus:border-brand focus:ring-2 focus:ring-brand/20"
            />
          </label>
        </div>

        {filteredItems.length === 0 ? (
          <div className="flex flex-col items-center justify-center px-6 py-16 text-center">
            <span className="grid size-12 place-items-center rounded-2xl bg-muted text-ink-muted">
              <Package size={22} />
            </span>
            <p className="mt-4 text-sm font-bold text-ink">Nenhum item encontrado</p>
            <p className="mt-1 text-sm text-ink-muted">
              Tente buscar por outro nome, categoria ou ID.
            </p>
            <button
              type="button"
              onClick={() => setQuery('')}
              className="mt-4 text-sm font-bold text-brand transition hover:text-brand-dark"
            >
              Limpar busca
            </button>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full min-w-[760px] text-left text-sm">
              <thead className="border-b border-line bg-canvas/60 text-[11px] font-bold uppercase tracking-wider text-ink-muted">
                <tr>
                  <th className="px-6 py-3 font-bold">Item</th>
                  <th className="px-4 py-3 font-bold">Categoria</th>
                  <th className="px-4 py-3 font-bold">Preço</th>
                  <th className="px-4 py-3 font-bold">Estoque</th>
                  <th className="px-4 py-3 font-bold">Vendas</th>
                  <th className="px-4 py-3 font-bold">Status</th>
                  <th className="px-6 py-3 text-right font-bold">
                    <span className="sr-only">Ações</span>
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-line-soft">
                {filteredItems.map((item) => {
                  const status = STATUS[item.status];
                  return (
                    <tr key={item.id} className="group transition hover:bg-canvas/70">
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-3">
                          <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-brand/12 text-brand">
                            <Package size={18} />
                          </span>
                          <div>
                            <p className="font-bold text-ink">{item.name}</p>
                            <p className="text-xs text-ink-muted">{item.id}</p>
                          </div>
                        </div>
                      </td>
                      <td className="px-4 py-4">
                        <Badge tone="neutral" withDot={false}>
                          {item.category}
                        </Badge>
                      </td>
                      <td className="px-4 py-4 font-bold whitespace-nowrap text-ink">
                        {formatCurrency(item.price)}
                      </td>
                      <td className="px-4 py-4">
                        <div className="flex items-center gap-2.5">
                          <span className="w-8 text-sm font-semibold text-ink">{item.stock}</span>
                          <span className="h-1.5 w-20 overflow-hidden rounded-full bg-muted">
                            <span
                              className={cn(
                                'block h-full rounded-full',
                                item.status === 'esgotado'
                                  ? 'bg-danger'
                                  : item.status === 'baixo'
                                    ? 'bg-warning'
                                    : 'bg-success',
                              )}
                              style={{ width: `${(item.stock / maxStock) * 100}%` }}
                            />
                          </span>
                        </div>
                      </td>
                      <td className="px-4 py-4">
                        <div className="flex items-center gap-2.5">
                          <span className="w-8 text-sm font-semibold text-ink">{item.sales}</span>
                          <span className="h-1.5 w-20 overflow-hidden rounded-full bg-muted">
                            <span
                              className="block h-full rounded-full bg-brand"
                              style={{ width: `${(item.sales / maxSales) * 100}%` }}
                            />
                          </span>
                        </div>
                      </td>
                      <td className="px-4 py-4">
                        <Badge tone={status.tone}>{status.label}</Badge>
                      </td>
                      <td className="px-6 py-4 text-right">
                        <button
                          type="button"
                          aria-label={`Abrir ${item.name}`}
                          className="grid size-9 place-items-center rounded-xl text-ink-muted transition group-hover:bg-brand/10 group-hover:text-brand"
                        >
                          <ArrowUpRight size={17} />
                        </button>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </section>
    </div>
  );
}
