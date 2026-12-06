import { useCallback, useEffect, useMemo, useState } from "react";
import {
  AlertTriangle,
  CalendarDays,
  CheckCircle2,
  MapPin,
  Search,
  ShieldAlert,
  TriangleAlert,
} from "lucide-react";
import { OperationalPageHeader } from "../../components/Shared/OperationalPageHeader";
import { StatCard } from "../../components/Dashboard/StatCard";
import { riscoService } from "../../services/riscoService";
import type { Risco } from "../../types/risco";

const normalize = (value: string) =>
  value
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase();

const levelStyles: Record<string, string> = {
  baixo: "bg-emerald-50 text-emerald-700 ring-emerald-200 dark:bg-emerald-400/10 dark:text-emerald-300 dark:ring-emerald-400/20",
  moderado: "bg-amber-50 text-amber-700 ring-amber-200 dark:bg-amber-400/10 dark:text-amber-300 dark:ring-amber-400/20",
  alto: "bg-orange-50 text-orange-700 ring-orange-200 dark:bg-orange-400/10 dark:text-orange-300 dark:ring-orange-400/20",
  critico: "bg-rose-50 text-rose-700 ring-rose-200 dark:bg-rose-400/10 dark:text-rose-300 dark:ring-rose-400/20",
};

const levelLabels = [
  { key: "baixo", label: "Baixo", color: "bg-emerald-500" },
  { key: "moderado", label: "Moderado", color: "bg-amber-500" },
  { key: "alto", label: "Alto", color: "bg-orange-500" },
  { key: "critico", label: "Crítico", color: "bg-rose-500" },
];

const statusStyle = (status: string) => {
  const key = normalize(status);
  if (key === "resolvido") {
    return "bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-300";
  }
  if (key === "monitorado" || key === "monitorando") {
    return "bg-sky-50 text-sky-700 dark:bg-sky-400/10 dark:text-sky-300";
  }
  return "bg-rose-50 text-rose-700 dark:bg-rose-400/10 dark:text-rose-300";
};

const formatDate = (value: string) => {
  const datePart = value.slice(0, 10);
  const [year, month, day] = datePart.split("-").map(Number);
  if (year === undefined || month === undefined || day === undefined) {
    return "Data não informada";
  }
  const date = new Date(year, month - 1, day);
  return Number.isNaN(date.getTime()) ||
    date.getFullYear() !== year ||
    date.getMonth() !== month - 1 ||
    date.getDate() !== day
    ? "Data não informada"
    : date.toLocaleDateString("pt-BR");
};

export function RiscosPage() {
  const [riscos, setRiscos] = useState<Risco[]>([]);
  const [search, setSearch] = useState("");
  const [levelFilter, setLevelFilter] = useState("");
  const [statusFilter, setStatusFilter] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const carregarRiscos = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      setRiscos(await riscoService.getAll());
    } catch (err) {
      console.error("Erro ao carregar riscos.", err);
      setError("Não foi possível carregar os riscos.");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void carregarRiscos();
  }, [carregarRiscos]);

  const filteredRisks = useMemo(() => {
    const query = normalize(search.trim());
    return riscos.filter((risk) => {
      const matchesSearch =
        !query ||
        [risk.titulo, risk.tipo, risk.cidade, risk.bairro, risk.status]
          .some((value) => normalize(value ?? "").includes(query));
      const matchesLevel = !levelFilter || normalize(risk.nivel) === levelFilter;
          const riskStatus = normalize(risk.status);
          const matchesStatus =
            !statusFilter ||
            (statusFilter === "monitoramento"
              ? riskStatus === "monitorado" || riskStatus === "monitorando"
              : riskStatus === statusFilter);
      return matchesSearch && matchesLevel && matchesStatus;
    });
  }, [riscos, search, levelFilter, statusFilter]);

  const activeCount = riscos.filter((risk) => {
    const status = normalize(risk.status);
    return status === "ativo" || status === "monitorado" || status === "monitorando";
  }).length;
  const criticalCount = riscos.filter((risk) => {
    const level = normalize(risk.nivel);
    return level === "alto" || level === "critico";
  }).length;
  const resolvedCount = riscos.filter((risk) => normalize(risk.status) === "resolvido").length;
  const levelCounts = levelLabels.map((level) => ({
    ...level,
    count: riscos.filter((risk) => normalize(risk.nivel) === level.key).length,
  }));
  const totalCount = Math.max(1, riscos.length);

  return (
    <main className="space-y-6 p-4 sm:p-6">
      <OperationalPageHeader
        eyebrow="Monitoramento de ameaças"
        title="Gestão de riscos"
        description="Acompanhe os pontos de atenção, priorize ameaças e consulte sua localização."
        icon={<ShieldAlert size={15} />}
        loading={loading}
        onRefresh={() => void carregarRiscos()}
      />

      {error && (
        <div
          role="alert"
          className="rounded-2xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-700 dark:border-rose-900/50 dark:bg-rose-950/20 dark:text-rose-300"
        >
          {error}
        </div>
      )}

      <section aria-label="Resumo de riscos" className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard
          title="Pontos cadastrados"
          value={riscos.length}
          subtitle="Total registrado na API"
          icon={<MapPin size={20} />}
          color="blue"
        />
        <StatCard
          title="Em acompanhamento"
          value={activeCount}
          subtitle="Ativos ou monitorados"
          icon={<ShieldAlert size={20} />}
          color="purple"
        />
        <StatCard
          title="Alto / crítico"
          value={criticalCount}
          subtitle="Requerem maior atenção"
          icon={<TriangleAlert size={20} />}
          color="red"
        />
        <StatCard
          title="Resolvidos"
          value={resolvedCount}
          subtitle="Com status resolvido"
          icon={<CheckCircle2 size={20} />}
          color="green"
        />
      </section>

      <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900">
        <div className="mb-4 flex flex-wrap items-end justify-between gap-3">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-slate-500 dark:text-slate-400">
              Níveis de severidade
            </p>
            <h2 className="mt-1 text-lg font-bold text-slate-900 dark:text-white">
              Distribuição dos riscos
            </h2>
          </div>
          <span className="text-xs text-slate-500 dark:text-slate-400">
            {riscos.length} registro(s)
          </span>
        </div>
        <div className="flex h-3 overflow-hidden rounded-full bg-slate-100 dark:bg-slate-800">
          {levelCounts.map((level) => (
            <div
              key={level.key}
              className={`${level.color} transition-all`}
              style={{ width: `${(level.count / totalCount) * 100}%` }}
              title={`${level.label}: ${level.count}`}
            />
          ))}
        </div>
        <div className="mt-3 flex flex-wrap gap-x-5 gap-y-2">
          {levelCounts.map((level) => (
            <div key={level.key} className="flex items-center gap-2 text-xs">
              <span className={`h-2 w-2 rounded-full ${level.color}`} />
              <span className="text-slate-500 dark:text-slate-400">{level.label}</span>
              <span className="font-semibold text-slate-800 dark:text-slate-200">{level.count}</span>
            </div>
          ))}
        </div>
      </section>

      <section className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm dark:border-slate-800 dark:bg-slate-900">
        <div className="grid gap-3 md:grid-cols-[minmax(0,1fr)_200px_200px]">
          <label className="relative block">
            <span className="sr-only">Buscar riscos</span>
            <Search
              size={16}
              className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
            />
            <input
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder="Buscar por título, tipo, cidade ou bairro"
              className="w-full rounded-xl border border-slate-200 bg-white py-2.5 pl-9 pr-3 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-cyan-500 focus:ring-2 focus:ring-cyan-500/10 dark:border-slate-700 dark:bg-slate-800 dark:text-white"
            />
          </label>
          <select
            aria-label="Filtrar por nível"
            value={levelFilter}
            onChange={(event) => setLevelFilter(event.target.value)}
            className="rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-sm text-slate-700 outline-none focus:border-cyan-500 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
          >
            <option value="">Todos os níveis</option>
            {levelLabels.map(({ key, label }) => (
              <option key={key} value={key}>
                {label}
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
            <option value="ativo">Ativo</option>
            <option value="monitoramento">Em monitoramento</option>
            <option value="resolvido">Resolvido</option>
          </select>
        </div>
      </section>

      {loading && riscos.length === 0 ? (
        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {Array.from({ length: 3 }, (_, index) => (
            <div
              key={index}
              className="h-52 animate-pulse rounded-2xl bg-slate-200 dark:bg-slate-800"
            />
          ))}
        </div>
      ) : filteredRisks.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-slate-300 bg-white px-6 py-12 text-center dark:border-slate-700 dark:bg-slate-900">
          <AlertTriangle className="mx-auto mb-3 text-slate-400" size={24} />
          <p className="font-semibold text-slate-800 dark:text-slate-100">
            {riscos.length === 0 ? "Nenhum risco cadastrado" : "Nenhum risco encontrado"}
          </p>
          <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
            {riscos.length === 0
              ? "Os riscos registrados aparecerão aqui."
              : "Ajuste a busca ou os filtros para ver outros resultados."}
          </p>
        </div>
      ) : (
        <section aria-label="Lista de riscos" className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {filteredRisks.map((risk) => {
            const level = normalize(risk.nivel);
            const lat = risk.latitude?.trim();
            const lon = risk.longitude?.trim();

            return (
              <article
                key={risk.id}
                className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition hover:-translate-y-0.5 hover:shadow-md dark:border-slate-800 dark:bg-slate-900"
              >
                <div
                  className={`h-1 ${
                    level === "critico"
                      ? "bg-rose-500"
                      : level === "alto"
                        ? "bg-orange-500"
                        : level === "moderado"
                          ? "bg-amber-500"
                          : "bg-emerald-500"
                  }`}
                />
                <div className="p-5">
                  <div className="flex items-start justify-between gap-3">
                    <div className="min-w-0">
                      <p className="text-xs font-semibold uppercase tracking-wide text-slate-500 dark:text-slate-400">
                        {risk.tipo}
                      </p>
                      <h3 className="mt-1 line-clamp-2 text-lg font-bold text-slate-900 dark:text-white">
                        {risk.titulo}
                      </h3>
                    </div>
                    <span
                      className={`shrink-0 rounded-full px-2.5 py-1 text-xs font-semibold ring-1 ring-inset ${
                        levelStyles[level] ??
                        "bg-slate-100 text-slate-700 ring-slate-200 dark:bg-slate-800 dark:text-slate-300 dark:ring-slate-700"
                      }`}
                    >
                      {risk.nivel}
                    </span>
                  </div>

                  <div className="mt-4 space-y-2 text-sm text-slate-600 dark:text-slate-300">
                    <p className="flex items-center gap-2">
                      <MapPin className="shrink-0 text-cyan-600 dark:text-cyan-300" size={15} />
                      <span className="truncate">
                        {[risk.bairro, risk.cidade].filter(Boolean).join(", ") || "Local não informado"}
                      </span>
                    </p>
                    <p className="flex items-center gap-2">
                      <CalendarDays className="shrink-0 text-slate-400" size={15} />
                      Identificado em {formatDate(risk.dataIdentificacao)}
                    </p>
                  </div>

                  <div className="mt-4 flex items-center justify-between gap-3 border-t border-slate-100 pt-3 dark:border-slate-800">
                    <span
                      className={`rounded-full px-2.5 py-1 text-xs font-semibold ${statusStyle(risk.status)}`}
                    >
                      {risk.status}
                    </span>
                    <span className="truncate text-xs text-slate-500 dark:text-slate-400">
                      {lat && lon ? `${lat}, ${lon}` : "Sem coordenadas"}
                    </span>
                  </div>
                  {risk.descricao && (
                    <details className="mt-3 text-xs text-slate-500 dark:text-slate-400">
                      <summary className="cursor-pointer font-medium text-cyan-700 dark:text-cyan-300">
                        Ver descrição
                      </summary>
                      <p className="mt-2 leading-5">{risk.descricao}</p>
                    </details>
                  )}
                </div>
              </article>
            );
          })}
        </section>
      )}
    </main>
  );
}

export default RiscosPage;
