import { useCallback, useEffect, useMemo, useState } from "react";
import {
  CalendarClock,
  CheckCircle2,
  Fuel,
  Gauge,
  MapPin,
  Search,
  Truck,
  Wrench,
} from "lucide-react";
import { StatCard } from "../../components/Dashboard/StatCard";
import { OperationalPageHeader } from "../../components/Shared/OperationalPageHeader";
import { viaturaService } from "../../services/viaturaService";
import type { Viatura } from "../../types/viatura";

const normalize = (value: string) =>
  value
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase();

const statusClass = (status: string) => {
  const key = normalize(status).replace(/[\s_-]/g, "");
  if (key.includes("manutenc")) {
    return "bg-amber-50 text-amber-700 dark:bg-amber-400/10 dark:text-amber-300";
  }
  if (key.includes("dispon")) {
    return "bg-emerald-50 text-emerald-700 dark:bg-emerald-400/10 dark:text-emerald-300";
  }
  if (key.includes("oper") || key.includes("uso")) {
    return "bg-sky-50 text-sky-700 dark:bg-sky-400/10 dark:text-sky-300";
  }
  return "bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-300";
};

const parseLocalDate = (value?: string | null) => {
  if (!value) return null;
  const [year, month, day] = value.slice(0, 10).split("-").map(Number);
  if (year === undefined || month === undefined || day === undefined) return null;
  const date = new Date(year, month - 1, day);
  return Number.isNaN(date.getTime()) ||
    date.getFullYear() !== year ||
    date.getMonth() !== month - 1 ||
    date.getDate() !== day
    ? null
    : date;
};

const formatDate = (value?: string | null) => {
  const date = parseLocalDate(value);
  return date ? date.toLocaleDateString("pt-BR") : "Não informada";
};

const daysUntil = (value?: string | null) => {
  const date = parseLocalDate(value);
  if (!date) return null;
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  return Math.ceil((date.getTime() - today.getTime()) / 86_400_000);
};

export function ViaturasPage() {
  const [viaturas, setViaturas] = useState<Viatura[]>([]);
  const [search, setSearch] = useState("");
  const [typeFilter, setTypeFilter] = useState("");
  const [statusFilter, setStatusFilter] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const carregarViaturas = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      setViaturas(await viaturaService.getAll());
    } catch (err) {
      console.error("Erro ao carregar viaturas.", err);
      setError("Não foi possível carregar a frota.");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void carregarViaturas();
  }, [carregarViaturas]);

  const types = useMemo(
    () => Array.from(new Set(viaturas.map((vehicle) => vehicle.tipo).filter(Boolean))).sort(),
    [viaturas],
  );
  const statuses = useMemo(
    () => Array.from(new Set(viaturas.map((vehicle) => vehicle.status).filter(Boolean))).sort(),
    [viaturas],
  );

  const filteredVehicles = useMemo(() => {
    const query = normalize(search.trim());
    return viaturas.filter((vehicle) => {
      const matchesSearch =
        !query ||
        [vehicle.prefixo, vehicle.placa, vehicle.modelo, vehicle.marca, vehicle.tipo]
          .some((value) => normalize(value ?? "").includes(query));
      const matchesType = !typeFilter || vehicle.tipo === typeFilter;
      const matchesStatus = !statusFilter || vehicle.status === statusFilter;
      return matchesSearch && matchesType && matchesStatus;
    });
  }, [viaturas, search, typeFilter, statusFilter]);

  const availableCount = viaturas.filter(
    (vehicle) => normalize(vehicle.status).replace(/[\s_-]/g, "") === "disponivel",
  ).length;
  const operationCount = viaturas.filter((vehicle) => {
    const status = normalize(vehicle.status).replace(/[\s_-]/g, "");
    return status.includes("oper") || status.includes("uso");
  }).length;
  const maintenanceCount = viaturas.filter((vehicle) =>
    normalize(vehicle.status).includes("manutenc"),
  ).length;
  const maintenanceDueCount = viaturas.filter((vehicle) => {
    const days = daysUntil(vehicle.proximaManutencao);
    return days !== null && days <= 30;
  }).length;

  return (
    <main className="space-y-6 p-4 sm:p-6">
      <OperationalPageHeader
        eyebrow="Mobilidade operacional"
        title="Gestão de viaturas"
        description="Acompanhe a disponibilidade da frota, o combustível e as próximas manutenções."
        icon={<Truck size={15} />}
        loading={loading}
        onRefresh={() => void carregarViaturas()}
      />

      {error && (
        <div
          role="alert"
          className="rounded-2xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-700 dark:border-rose-900/50 dark:bg-rose-950/20 dark:text-rose-300"
        >
          {error}
        </div>
      )}

      <section aria-label="Resumo da frota" className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard
          title="Viaturas cadastradas"
          value={viaturas.length}
          subtitle="Veículos no sistema"
          icon={<Truck size={20} />}
          color="blue"
        />
        <StatCard
          title="Disponíveis"
          value={availableCount}
          subtitle="Prontas para mobilização"
          icon={<CheckCircle2 size={20} />}
          color="green"
        />
        <StatCard
          title="Em operação"
          value={operationCount}
          subtitle="Status reportado pela API"
          icon={<Gauge size={20} />}
          color="purple"
        />
        <StatCard
          title="Manutenção"
          value={maintenanceCount}
          subtitle={`${maintenanceDueCount} com revisão em até 30 dias ou vencida`}
          icon={<Wrench size={20} />}
          color="orange"
        />
      </section>

      <section className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm dark:border-slate-800 dark:bg-slate-900">
        <div className="grid gap-3 md:grid-cols-[minmax(0,1fr)_200px_200px]">
          <label className="relative block">
            <span className="sr-only">Buscar viaturas</span>
            <Search
              size={16}
              className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
            />
            <input
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder="Buscar por prefixo, placa, modelo ou marca"
              className="w-full rounded-xl border border-slate-200 bg-white py-2.5 pl-9 pr-3 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-cyan-500 focus:ring-2 focus:ring-cyan-500/10 dark:border-slate-700 dark:bg-slate-800 dark:text-white"
            />
          </label>
          <select
            aria-label="Filtrar por tipo"
            value={typeFilter}
            onChange={(event) => setTypeFilter(event.target.value)}
            className="rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-sm text-slate-700 outline-none focus:border-cyan-500 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
          >
            <option value="">Todos os tipos</option>
            {types.map((type) => (
              <option key={type} value={type}>
                {type}
              </option>
            ))}
          </select>
          <select
            aria-label="Filtrar por status"
            value={statusFilter}
            onChange={(event) => setStatusFilter(event.target.value)}
            className="rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-sm text-slate-700 outline-none focus:border-cyan-500 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
          >
            <option value="">Todos os status</option>
            {statuses.map((status) => (
              <option key={status} value={status}>
                {status}
              </option>
            ))}
          </select>
        </div>
      </section>

      {loading && viaturas.length === 0 ? (
        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {Array.from({ length: 3 }, (_, index) => (
            <div
              key={index}
              className="h-64 animate-pulse rounded-2xl bg-slate-200 dark:bg-slate-800"
            />
          ))}
        </div>
      ) : filteredVehicles.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-slate-300 bg-white px-6 py-12 text-center dark:border-slate-700 dark:bg-slate-900">
          <Truck className="mx-auto mb-3 text-slate-400" size={24} />
          <p className="font-semibold text-slate-800 dark:text-slate-100">
            {viaturas.length === 0 ? "Nenhuma viatura cadastrada" : "Nenhuma viatura encontrada"}
          </p>
          <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
            {viaturas.length === 0
              ? "Os veículos cadastrados aparecerão aqui."
              : "Ajuste a busca ou os filtros para ver outros resultados."}
          </p>
        </div>
      ) : (
        <section aria-label="Lista de viaturas" className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {filteredVehicles.map((vehicle) => {
            const fuelCapacity = Number(vehicle.capacidadeCombustivel);
            const fuelLevel = Number(vehicle.nivelCombustivel);
            const hasFuelData =
              Number.isFinite(fuelCapacity) &&
              fuelCapacity > 0 &&
              Number.isFinite(fuelLevel);
            const fuelPercent = hasFuelData
              ? Math.min(100, Math.max(0, Math.round((fuelLevel / fuelCapacity) * 100)))
              : 0;
            const maintenanceDays = daysUntil(vehicle.proximaManutencao);
            const maintenanceWarning =
              maintenanceDays !== null && maintenanceDays <= 30;

            return (
              <article
                key={vehicle.id}
                className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md dark:border-slate-800 dark:bg-slate-900"
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="flex min-w-0 items-center gap-3">
                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-sky-50 text-sky-700 dark:bg-sky-400/10 dark:text-sky-300">
                      <Truck size={20} />
                    </span>
                    <div className="min-w-0">
                      <h2 className="truncate font-bold text-slate-900 dark:text-white">
                        {vehicle.prefixo}
                      </h2>
                      <p className="mt-0.5 truncate text-xs text-slate-500 dark:text-slate-400">
                        {vehicle.marca} {vehicle.modelo}
                      </p>
                    </div>
                  </div>
                  <span
                    className={`shrink-0 rounded-full px-2.5 py-1 text-xs font-semibold ${statusClass(vehicle.status)}`}
                  >
                    {vehicle.status || "Status não informado"}
                  </span>
                </div>

                <div className="mt-4 flex items-center justify-between rounded-xl bg-slate-50 px-3.5 py-3 dark:bg-slate-800/70">
                  <div>
                    <p className="text-[11px] font-medium uppercase tracking-wide text-slate-500 dark:text-slate-400">
                      Placa
                    </p>
                    <p className="mt-0.5 font-semibold tracking-wide text-slate-800 dark:text-slate-100">
                      {vehicle.placa}
                    </p>
                  </div>
                  <div className="text-right">
                    <p className="text-[11px] font-medium uppercase tracking-wide text-slate-500 dark:text-slate-400">
                      Tipo
                    </p>
                    <p className="mt-0.5 font-semibold text-slate-800 dark:text-slate-100">
                      {vehicle.tipo}
                    </p>
                  </div>
                </div>

                <div className="mt-4">
                  <div className="flex items-center justify-between text-xs">
                    <span className="flex items-center gap-1.5 font-medium text-slate-600 dark:text-slate-300">
                      <Fuel size={14} /> Combustível
                    </span>
                    <span className="font-semibold text-slate-800 dark:text-slate-100">
                      {hasFuelData
                        ? `${fuelLevel.toLocaleString("pt-BR")} / ${fuelCapacity.toLocaleString("pt-BR")} L`
                        : "Sem informação"}
                    </span>
                  </div>
                  {hasFuelData && (
                    <div
                      className="mt-2 h-2 overflow-hidden rounded-full bg-slate-100 dark:bg-slate-800"
                      role="progressbar"
                      aria-label={`Combustível de ${vehicle.prefixo}`}
                      aria-valuemin={0}
                      aria-valuemax={100}
                      aria-valuenow={fuelPercent}
                    >
                      <div
                        className={`h-full rounded-full ${
                          fuelPercent <= 20
                            ? "bg-rose-500"
                            : fuelPercent <= 45
                              ? "bg-amber-500"
                              : "bg-cyan-500"
                        }`}
                        style={{ width: `${fuelPercent}%` }}
                      />
                    </div>
                  )}
                </div>

                <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-slate-100 pt-3 text-xs dark:border-slate-800">
                  <span className="font-medium text-slate-600 dark:text-slate-300">
                    {Number(vehicle.kmAtual).toLocaleString("pt-BR")} km
                  </span>
                  <span
                    className={`inline-flex items-center gap-1.5 ${
                      maintenanceWarning
                        ? maintenanceDays !== null && maintenanceDays < 0
                          ? "font-semibold text-rose-600 dark:text-rose-300"
                          : "font-semibold text-amber-700 dark:text-amber-300"
                        : "text-slate-500 dark:text-slate-400"
                    }`}
                  >
                    {maintenanceWarning ? <Wrench size={13} /> : <CalendarClock size={13} />}
                    {maintenanceDays === null
                      ? "Manutenção não informada"
                      : maintenanceDays < 0
                        ? `Manutenção vencida há ${Math.abs(maintenanceDays)} dia(s)`
                        : maintenanceDays <= 30
                          ? `Revisão em ${maintenanceDays} dia(s)`
                          : `Revisão: ${formatDate(vehicle.proximaManutencao)}`}
                  </span>
                </div>

                {(vehicle.localizacaoAtual || vehicle.responsavel) && (
                  <div className="mt-3 space-y-1 text-xs text-slate-500 dark:text-slate-400">
                    {vehicle.localizacaoAtual && (
                      <p className="flex items-center gap-1.5 truncate">
                        <MapPin size={13} className="shrink-0" />
                        {vehicle.localizacaoAtual}
                      </p>
                    )}
                    {vehicle.responsavel && <p className="truncate">Responsável: {vehicle.responsavel}</p>}
                  </div>
                )}
              </article>
            );
          })}
        </section>
      )}
    </main>
  );
}

export default ViaturasPage;
