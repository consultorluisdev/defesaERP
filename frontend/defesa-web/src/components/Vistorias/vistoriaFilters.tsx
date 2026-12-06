import {
  TiposVistoria,
  StatusVistoria,
  PrioridadesVistoria,
} from "../../types/vistoria";
import { FilterX, Search, SlidersHorizontal } from "lucide-react";

interface VistoriaFiltersProps {
  busca: string;
  tipo: string;
  status: string;
  prioridade: string;
  onBuscaChange: (value: string) => void;
  onTipoChange: (value: string) => void;
  onStatusChange: (value: string) => void;
  onPrioridadeChange: (value: string) => void;
  onLimpar: () => void;
}

export default function VistoriaFilters({
  busca,
  tipo,
  status,
  prioridade,
  onBuscaChange,
  onTipoChange,
  onStatusChange,
  onPrioridadeChange,
  onLimpar,
}: VistoriaFiltersProps) {
  const filtrosAtivos = [tipo, status, prioridade].filter(Boolean).length + (busca.trim() ? 1 : 0);
  const inputClassName =
    "w-full rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-cyan-500 focus:ring-4 focus:ring-cyan-500/10 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100";

  return (
    <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900">
      <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-cyan-50 text-cyan-700 dark:bg-cyan-400/10 dark:text-cyan-300">
            <SlidersHorizontal size={18} />
          </div>
          <div>
            <h2 className="text-sm font-semibold text-slate-900 dark:text-white">Buscar e filtrar</h2>
            <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
              Refine a lista por local, status e prioridade.
            </p>
          </div>
        </div>
        <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-medium text-slate-600 dark:bg-slate-800 dark:text-slate-300">
          {filtrosAtivos} {filtrosAtivos === 1 ? "filtro ativo" : "filtros ativos"}
        </span>
      </div>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-4">
        <div className="relative">
          <label
            htmlFor="vistoria-busca"
            className="mb-1.5 block text-xs font-semibold text-slate-600 dark:text-slate-400"
          >
            Protocolo ou local
          </label>
          <Search
            size={16}
            className="pointer-events-none absolute bottom-3 left-3 text-slate-400"
          />
          <input
            id="vistoria-busca"
            type="text"
            value={busca}
            onChange={(e) => onBuscaChange(e.target.value)}
            placeholder="Protocolo, solicitante ou município..."
            className={`${inputClassName} pl-9`}
          />
        </div>

        <div>
          <label
            htmlFor="vistoria-tipo"
            className="mb-1.5 block text-xs font-semibold text-slate-600 dark:text-slate-400"
          >
            Tipo
          </label>
          <select
            id="vistoria-tipo"
            value={tipo}
            onChange={(e) => onTipoChange(e.target.value)}
            className={inputClassName}
          >
            <option value="">Todos os tipos</option>
            {Object.values(TiposVistoria).map((item) => (
              <option key={item} value={item}>
                {item}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label
            htmlFor="vistoria-status"
            className="mb-1.5 block text-xs font-semibold text-slate-600 dark:text-slate-400"
          >
            Status
          </label>
          <select
            id="vistoria-status"
            value={status}
            onChange={(e) => onStatusChange(e.target.value)}
            className={inputClassName}
          >
            <option value="">Todos os status</option>
            {Object.values(StatusVistoria).map((item) => (
              <option key={item} value={item}>
                {item}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label
            htmlFor="vistoria-prioridade"
            className="mb-1.5 block text-xs font-semibold text-slate-600 dark:text-slate-400"
          >
            Prioridade
          </label>
          <select
            id="vistoria-prioridade"
            value={prioridade}
            onChange={(e) => onPrioridadeChange(e.target.value)}
            className={inputClassName}
          >
            <option value="">Todas as prioridades</option>
            {Object.values(PrioridadesVistoria).map((item) => (
              <option key={item} value={item}>
                {item}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="mt-4 flex justify-end">
        <button
          type="button"
          onClick={onLimpar}
          disabled={filtrosAtivos === 0}
          className="inline-flex items-center gap-2 rounded-xl border border-slate-200 px-3.5 py-2 text-sm font-semibold text-slate-600 transition hover:border-rose-200 hover:bg-rose-50 hover:text-rose-700 disabled:cursor-not-allowed disabled:opacity-40 dark:border-slate-700 dark:text-slate-300 dark:hover:border-rose-900 dark:hover:bg-rose-950/30 dark:hover:text-rose-300"
        >
          <FilterX size={15} /> Limpar filtros
        </button>
      </div>
    </section>
  );
}