import { useCallback, useEffect, useState } from "react";
import {
  Activity,
  AlertTriangle,
  ArrowUpRight,
  Building2,
  Clock3,
  MapPin,
  RefreshCw,
  ShieldAlert,
  Siren,
  UsersRound,
} from "lucide-react";
import { Link } from "react-router-dom";
import { AlertList } from "../components/Dashboard/AlertList";
import { RiskRadar } from "../components/Dashboard/RiskRadar";
import { StatCard } from "../components/Dashboard/StatCard";
import { dashboardService, type DashboardResponse } from "../services/dashboardService";
import { riscoService } from "../services/riscoService";
import type { Risco } from "../types/risco";

const priorityClasses: Record<string, string> = {
  baixa: "bg-sky-50 text-sky-700 ring-sky-200 dark:bg-sky-400/10 dark:text-sky-300 dark:ring-sky-400/20",
  media: "bg-amber-50 text-amber-700 ring-amber-200 dark:bg-amber-400/10 dark:text-amber-300 dark:ring-amber-400/20",
  alta: "bg-orange-50 text-orange-700 ring-orange-200 dark:bg-orange-400/10 dark:text-orange-300 dark:ring-orange-400/20",
  critica: "bg-rose-50 text-rose-700 ring-rose-200 dark:bg-rose-400/10 dark:text-rose-300 dark:ring-rose-400/20",
};

const normalize = (value: string) =>
  value
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase();

export const Dashboard = () => {
  const [resumo, setResumo] = useState<DashboardResponse | null>(null);
  const [riscos, setRiscos] = useState<Risco[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [radarError, setRadarError] = useState<string | null>(null);
  const [lastUpdated, setLastUpdated] = useState<Date | null>(null);

  const carregarDados = useCallback(async () => {
    setLoading(true);
    setError(null);
    setRadarError(null);

    const [dashboardResult, risksResult] = await Promise.allSettled([
      dashboardService.getResumo(),
      riscoService.getAtivos(),
    ]);

    if (dashboardResult.status === "fulfilled") {
      setResumo(dashboardResult.value);
      setLastUpdated(new Date());
    } else {
      console.error("Erro ao carregar dashboard.", dashboardResult.reason);
      setError("Não foi possível atualizar o resumo operacional.");
    }

    if (risksResult.status === "fulfilled") {
      setRiscos(risksResult.value);
    } else {
      console.error("Erro ao carregar riscos do radar.", risksResult.reason);
      setRadarError("Não foi possível carregar os riscos ativos do radar.");
    }

    setLoading(false);
  }, []);

  useEffect(() => {
    void carregarDados();
  }, [carregarDados]);

  if (loading && !resumo) {
    return (
      <div className="space-y-6 p-4 sm:p-6">
        <div className="h-48 animate-pulse rounded-3xl bg-slate-200 dark:bg-slate-800" />
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {Array.from({ length: 6 }, (_, index) => (
            <div
              key={index}
              className="h-32 animate-pulse rounded-2xl bg-slate-200 dark:bg-slate-800"
            />
          ))}
        </div>
      </div>
    );
  }

  if (error && !resumo) {
    return (
      <div className="m-4 rounded-2xl border border-rose-200 bg-rose-50 p-6 dark:border-rose-900/50 dark:bg-rose-950/20">
        <p role="alert" className="font-medium text-rose-700 dark:text-rose-300">
          {error}
        </p>
        <button
          type="button"
          onClick={() => void carregarDados()}
          disabled={loading}
          className="mt-4 inline-flex items-center gap-2 rounded-xl bg-slate-900 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-slate-700 disabled:opacity-60 dark:bg-white dark:text-slate-900 dark:hover:bg-slate-200"
        >
          <RefreshCw size={16} className={loading ? "animate-spin" : ""} />
          Tentar novamente
        </button>
      </div>
    );
  }

  if (!resumo) return <div className="p-6">Sem dados disponíveis.</div>;

  const updatedAt = lastUpdated?.toLocaleTimeString("pt-BR", {
    hour: "2-digit",
    minute: "2-digit",
  });

  return (
    <div className="space-y-6 p-4 sm:p-6">
      <section className="relative isolate overflow-hidden rounded-3xl bg-gradient-to-br from-slate-950 via-slate-900 to-indigo-950 px-6 py-7 text-white shadow-xl shadow-slate-950/10 sm:px-8 sm:py-9">
        <div
          aria-hidden="true"
          className="absolute -right-20 -top-32 -z-10 h-96 w-96 rounded-full border border-cyan-300/10"
        />
        <div
          aria-hidden="true"
          className="absolute -right-4 -top-16 -z-10 h-64 w-64 rounded-full border border-cyan-300/10"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 -z-20 opacity-[0.12]"
          style={{
            backgroundImage:
              "linear-gradient(rgba(148,163,184,.24) 1px, transparent 1px), linear-gradient(90deg, rgba(148,163,184,.24) 1px, transparent 1px)",
            backgroundSize: "36px 36px",
          }}
        />

        <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-cyan-300/20 bg-cyan-300/10 px-3 py-1.5 text-xs font-semibold uppercase tracking-[0.16em] text-cyan-200">
              <Activity size={14} />
              Centro de operações
            </div>
            <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">
              Painel de comando
            </h1>
            <p className="mt-2 max-w-xl text-sm leading-6 text-slate-300 sm:text-base">
              Ocorrências, alertas, equipes e riscos em uma visão operacional única.
            </p>
          </div>

          <div className="flex flex-col gap-3 sm:items-end">
            <div
              className={`inline-flex items-center gap-2 self-start rounded-full border px-3 py-1.5 text-xs font-medium sm:self-end ${
                error
                  ? "border-amber-300/20 bg-amber-300/10 text-amber-200"
                  : "border-emerald-300/20 bg-emerald-300/10 text-emerald-200"
              }`}
            >
              <span
                className={`h-1.5 w-1.5 rounded-full ${
                  error ? "bg-amber-300" : "bg-emerald-300"
                }`}
              />
              {error ? "Exibindo últimos dados" : "Resumo conectado"}
            </div>
            <div className="flex items-center gap-3">
              {updatedAt && (
                <span className="inline-flex items-center gap-1.5 text-xs text-slate-400">
                  <Clock3 size={14} />
                  Consulta às {updatedAt}
                </span>
              )}
              <button
                type="button"
                onClick={() => void carregarDados()}
                disabled={loading}
                className="inline-flex items-center gap-2 rounded-xl bg-white px-4 py-2.5 text-sm font-semibold text-slate-900 shadow-sm transition hover:bg-cyan-50 disabled:cursor-not-allowed disabled:opacity-60"
              >
                <RefreshCw size={15} className={loading ? "animate-spin" : ""} />
                {loading ? "Atualizando" : "Atualizar"}
              </button>
            </div>
          </div>
        </div>
      </section>

      {error && (
        <div
          role="alert"
          className="rounded-2xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-800 dark:border-amber-900/50 dark:bg-amber-950/20 dark:text-amber-200"
        >
          {error} Os últimos dados carregados continuam sendo exibidos.
        </div>
      )}

      <section aria-label="Indicadores operacionais" className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
        <StatCard
          title="Ocorrências abertas"
          value={resumo.ocorrenciaAbertas}
          subtitle="Demandas que precisam de atenção"
          icon={<Siren size={20} />}
          color="red"
        />
        <StatCard
          title="Alertas ativos"
          value={resumo.alertasAtivos}
          subtitle="Alertas registrados no sistema"
          icon={<AlertTriangle size={20} />}
          color="orange"
        />
        <StatCard
          title="Equipes em campo"
          value={resumo.equipes.length}
          subtitle="Equipes informadas pela operação"
          icon={<UsersRound size={20} />}
          color="green"
        />
        <StatCard
          title="Abrigos disponíveis"
          value={resumo.abrigosDisponiveis}
          subtitle="Disponibilidade reportada pela API"
          icon={<Building2 size={20} />}
          color="blue"
        />
        <StatCard
          title="Riscos ativos"
          value={riscos.length}
          subtitle="Pontos ativos monitorados"
          icon={<MapPin size={20} />}
          color="purple"
        />
        <StatCard
          title="Risco geral"
          value={resumo.riscoGeral}
          subtitle={`Índice informado: ${resumo.indiceRisco}`}
          icon={<ShieldAlert size={20} />}
          color="yellow"
        />
      </section>

      <section className="grid gap-6 xl:grid-cols-[minmax(0,1.55fr)_minmax(300px,0.8fr)]">
        <RiskRadar risks={riscos} loading={loading} error={radarError} />

        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900">
          <div className="flex items-start justify-between gap-3">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-slate-500 dark:text-slate-400">
                Acompanhar agora
              </p>
              <h2 className="mt-1 text-lg font-bold text-slate-900 dark:text-white">
                Últimos alertas
              </h2>
            </div>
            <Link
              to="/alertas"
              aria-label="Ver todos os alertas"
              className="rounded-lg p-2 text-slate-400 transition hover:bg-slate-100 hover:text-slate-700 dark:hover:bg-slate-800 dark:hover:text-white"
            >
              <ArrowUpRight size={18} />
            </Link>
          </div>
          <div className="mt-4">
            <AlertList alertas={resumo.ultimosAlertas} />
          </div>
        </div>
      </section>

      <section className="grid gap-6 xl:grid-cols-2">
        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900">
          <div className="mb-4 flex items-center justify-between gap-3">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-slate-500 dark:text-slate-400">
                Atendimento
              </p>
              <h2 className="mt-1 text-lg font-bold text-slate-900 dark:text-white">
                Ocorrências recentes
              </h2>
            </div>
            <Link
              to="/ocorrencias"
              aria-label="Ver todas as ocorrências"
              className="rounded-lg p-2 text-slate-400 transition hover:bg-slate-100 hover:text-slate-700 dark:hover:bg-slate-800 dark:hover:text-white"
            >
              <ArrowUpRight size={18} />
            </Link>
          </div>

          {resumo.ocorrenciasRecentes.length === 0 ? (
            <div className="rounded-xl border border-dashed border-slate-200 px-4 py-8 text-center text-sm text-slate-500 dark:border-slate-700 dark:text-slate-400">
              Nenhuma ocorrência recente para exibir.
            </div>
          ) : (
            <ul className="divide-y divide-slate-100 dark:divide-slate-800">
              {resumo.ocorrenciasRecentes.slice(0, 5).map((ocorrencia) => {
                const priority = normalize(ocorrencia.prioridade);

                return (
                  <li
                    key={ocorrencia.id}
                    className="flex items-center justify-between gap-4 py-3 first:pt-0 last:pb-0"
                  >
                    <div className="flex min-w-0 items-start gap-3">
                      <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-300">
                        <Siren size={16} />
                      </span>
                      <div className="min-w-0">
                        <p className="truncate text-sm font-semibold text-slate-800 dark:text-slate-100">
                          {ocorrencia.tipoOcorrencia}
                        </p>
                        <p className="mt-1 truncate text-xs text-slate-500 dark:text-slate-400">
                          {ocorrencia.numeroProtocolo} · {ocorrencia.cidade}
                        </p>
                      </div>
                    </div>
                    <span
                      className={`shrink-0 rounded-full px-2.5 py-1 text-[11px] font-semibold ring-1 ring-inset ${
                        priorityClasses[priority] ??
                        "bg-slate-100 text-slate-600 ring-slate-200 dark:bg-slate-800 dark:text-slate-300 dark:ring-slate-700"
                      }`}
                    >
                      {ocorrencia.prioridade}
                    </span>
                  </li>
                );
              })}
            </ul>
          )}
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900">
          <div className="mb-4 flex items-center justify-between gap-3">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-slate-500 dark:text-slate-400">
                Resposta em campo
              </p>
              <h2 className="mt-1 text-lg font-bold text-slate-900 dark:text-white">
                Equipes mobilizadas
              </h2>
            </div>
            <Link
              to="/equipes"
              aria-label="Ver todas as equipes"
              className="rounded-lg p-2 text-slate-400 transition hover:bg-slate-100 hover:text-slate-700 dark:hover:bg-slate-800 dark:hover:text-white"
            >
              <ArrowUpRight size={18} />
            </Link>
          </div>

          {resumo.equipes.length === 0 ? (
            <div className="rounded-xl border border-dashed border-slate-200 px-4 py-8 text-center text-sm text-slate-500 dark:border-slate-700 dark:text-slate-400">
              Nenhuma equipe em campo no momento.
            </div>
          ) : (
            <ul className="grid gap-3 sm:grid-cols-2">
              {resumo.equipes.slice(0, 4).map((equipe) => (
                <li
                  key={equipe.id}
                  className="rounded-xl border border-slate-100 bg-slate-50/80 p-3.5 dark:border-slate-800 dark:bg-slate-800/50"
                >
                  <div className="flex items-start justify-between gap-3">
                    <div className="min-w-0">
                      <p className="truncate text-sm font-semibold text-slate-800 dark:text-slate-100">
                        {equipe.nome}
                      </p>
                      <p className="mt-1 flex items-center gap-1 truncate text-xs text-slate-500 dark:text-slate-400">
                        <MapPin size={12} />
                        {equipe.local}
                      </p>
                    </div>
                    <span className="h-2 w-2 shrink-0 rounded-full bg-cyan-500 ring-4 ring-cyan-500/10" />
                  </div>
                  <p className="mt-3 border-t border-slate-200/70 pt-2.5 text-xs font-medium text-slate-600 dark:border-slate-700 dark:text-slate-300">
                    {equipe.status}
                  </p>
                </li>
              ))}
            </ul>
          )}
        </div>
      </section>
    </div>
  );
};

export default Dashboard;
