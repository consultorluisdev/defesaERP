import { useCallback, useEffect, useMemo, useState } from "react";
import { BedDouble, Building2, CheckCircle2, MapPinned, Plus, Search, XCircle } from "lucide-react";
import { StatCard } from "../../components/Dashboard/StatCard";
import { AbrigoForm } from "../../components/Abrigos/AbrigoForm";
import { AbrigoMap } from "../../components/Abrigos/AbrigoMap";
import { OperationalPageHeader } from "../../components/Shared/OperationalPageHeader";
import { abrigoService } from "../../services/abrigoService";
import type { Abrigo, CreateAbrigoDto } from "../../types/abrigo";

export function AbrigosPage() {
  const [abrigos, setAbrigos] = useState<Abrigo[]>([]);
  const [search, setSearch] = useState("");
  const [availabilityFilter, setAvailabilityFilter] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const [createError, setCreateError] = useState<string | null>(null);

  const carregarAbrigos = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      setAbrigos(await abrigoService.getAll());
    } catch (err) {
      console.error("Erro ao carregar abrigos.", err);
      setError("Não foi possível carregar os abrigos.");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void carregarAbrigos();
  }, [carregarAbrigos]);

  const filteredShelters = useMemo(() => {
    const query = search.trim().toLocaleLowerCase("pt-BR");
    return abrigos.filter((shelter) => {
      const matchesSearch = !query || shelter.nome.toLocaleLowerCase("pt-BR").includes(query);
      const matchesAvailability =
        !availabilityFilter ||
        (availabilityFilter === "available" ? shelter.disponivel : !shelter.disponivel);
      return matchesSearch && matchesAvailability;
    });
  }, [abrigos, search, availabilityFilter]);

  const availableCount = abrigos.filter((shelter) => shelter.disponivel).length;
  const unavailableCount = abrigos.length - availableCount;
  const totalCapacity = abrigos.reduce((sum, shelter) => sum + shelter.capacidade, 0);
  const availableCapacity = abrigos
    .filter((shelter) => shelter.disponivel)
    .reduce((sum, shelter) => sum + shelter.capacidade, 0);

  const handleCreateAbrigo = async (dto: CreateAbrigoDto) => {
    setIsSaving(true);
    setCreateError(null);
    try {
      await abrigoService.create(dto);
      setIsFormOpen(false);
      await carregarAbrigos();
    } catch (err) {
      console.error("Erro ao cadastrar abrigo.", err);
      setCreateError("Não foi possível cadastrar o abrigo. Verifique a conexão e tente novamente.");
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <main className="space-y-6 p-4 sm:p-6">
      <OperationalPageHeader
        eyebrow="Acolhimento e estrutura"
        title="Gestão de abrigos"
        description="Consulte a disponibilidade e a capacidade cadastrada dos pontos de acolhimento."
        icon={<Building2 size={15} />}
        loading={loading}
        onRefresh={() => void carregarAbrigos()}
        action={
          <button
            type="button"
            onClick={() => {
              setCreateError(null);
              setIsFormOpen(true);
            }}
            className="inline-flex items-center gap-2 rounded-xl bg-cyan-700 px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-cyan-800"
          >
            <Plus size={17} />
            Cadastrar abrigo
          </button>
        }
      />

      {error && (
        <div
          role="alert"
          className="rounded-2xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-700 dark:border-rose-900/50 dark:bg-rose-950/20 dark:text-rose-300"
        >
          {error}
        </div>
      )}

      <section aria-label="Resumo de abrigos" className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard
          title="Abrigos cadastrados"
          value={abrigos.length}
          subtitle="Unidades no sistema"
          icon={<Building2 size={20} />}
          color="blue"
        />
        <StatCard
          title="Disponíveis"
          value={availableCount}
          subtitle="Marcados como disponíveis"
          icon={<CheckCircle2 size={20} />}
          color="green"
        />
        <StatCard
          title="Indisponíveis"
          value={unavailableCount}
          subtitle="Não disponíveis no momento"
          icon={<XCircle size={20} />}
          color="orange"
        />
        <StatCard
          title="Capacidade cadastrada"
          value={totalCapacity.toLocaleString("pt-BR")}
          subtitle={`${availableCapacity.toLocaleString("pt-BR")} nos abrigos disponíveis`}
          icon={<BedDouble size={20} />}
          color="purple"
        />
      </section>

      <section
        aria-labelledby="shelter-map-title"
        className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm dark:border-slate-800 dark:bg-slate-900 sm:p-5"
      >
        <div className="mb-4 flex flex-wrap items-end justify-between gap-3">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-cyan-700 dark:text-cyan-300">
              Localização dos pontos de acolhimento
            </p>
            <h2 id="shelter-map-title" className="mt-1 flex items-center gap-2 text-lg font-bold text-slate-900 dark:text-white">
              <MapPinned size={18} className="text-cyan-700 dark:text-cyan-300" />
              Mapa de abrigos · Brusque
            </h2>
          </div>
          <span className="text-xs text-slate-500 dark:text-slate-400">
            {abrigos.filter((shelter) => shelter.latitude !== null && shelter.longitude !== null).length}{" "}
            com localização · OpenStreetMap
          </span>
        </div>
        <AbrigoMap abrigos={abrigos} />
        <div className="mt-3 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs text-slate-500 dark:text-slate-400">
          <span className="inline-flex items-center gap-2">
            <span className="h-2.5 w-2.5 rounded-full bg-cyan-600" />
            Abrigo disponível
          </span>
          <span className="inline-flex items-center gap-2">
            <span className="h-2.5 w-2.5 rounded-full bg-slate-500" />
            Abrigo indisponível
          </span>
          <span>Os marcadores aparecem após cadastrar as coordenadas do abrigo.</span>
        </div>
      </section>

      <section className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm dark:border-slate-800 dark:bg-slate-900">
        <div className="grid gap-3 md:grid-cols-[minmax(0,1fr)_220px]">
          <label className="relative block">
            <span className="sr-only">Buscar abrigos</span>
            <Search
              size={16}
              className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
            />
            <input
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder="Buscar abrigo pelo nome"
              className="w-full rounded-xl border border-slate-200 bg-white py-2.5 pl-9 pr-3 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-cyan-500 focus:ring-2 focus:ring-cyan-500/10 dark:border-slate-700 dark:bg-slate-800 dark:text-white"
            />
          </label>
          <select
            aria-label="Filtrar por disponibilidade"
            value={availabilityFilter}
            onChange={(event) => setAvailabilityFilter(event.target.value)}
            className="rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-sm text-slate-700 outline-none focus:border-cyan-500 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
          >
            <option value="">Todas as situações</option>
            <option value="available">Disponíveis</option>
            <option value="unavailable">Indisponíveis</option>
          </select>
        </div>
      </section>

      {loading && abrigos.length === 0 ? (
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {Array.from({ length: 3 }, (_, index) => (
            <div
              key={index}
              className="h-48 animate-pulse rounded-2xl bg-slate-200 dark:bg-slate-800"
            />
          ))}
        </div>
      ) : filteredShelters.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-slate-300 bg-white px-6 py-12 text-center dark:border-slate-700 dark:bg-slate-900">
          <Building2 className="mx-auto mb-3 text-slate-400" size={24} />
          <p className="font-semibold text-slate-800 dark:text-slate-100">
            {abrigos.length === 0 ? "Nenhum abrigo cadastrado" : "Nenhum abrigo encontrado"}
          </p>
          <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
            {abrigos.length === 0
              ? "Os abrigos registrados aparecerão aqui."
              : "Ajuste a busca ou o filtro de disponibilidade."}
          </p>
        </div>
      ) : (
        <section aria-label="Lista de abrigos" className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {filteredShelters.map((shelter) => (
            <article
              key={shelter.id}
              className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md dark:border-slate-800 dark:bg-slate-900"
            >
              <div className="flex items-start justify-between gap-3">
                <div className="flex min-w-0 items-center gap-3">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-sky-50 text-sky-700 dark:bg-sky-400/10 dark:text-sky-300">
                    <Building2 size={20} />
                  </span>
                  <div className="min-w-0">
                    <h2 className="truncate font-bold text-slate-900 dark:text-white">
                      {shelter.nome}
                    </h2>
                    <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
                      Abrigo #{shelter.id}
                    </p>
                  </div>
                </div>
                <span
                  className={`shrink-0 rounded-full px-2.5 py-1 text-xs font-semibold ${
                    shelter.disponivel
                      ? "bg-emerald-50 text-emerald-700 dark:bg-emerald-400/10 dark:text-emerald-300"
                      : "bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-300"
                  }`}
                >
                  {shelter.disponivel ? "Disponível" : "Indisponível"}
                </span>
              </div>

              <div className="mt-6 rounded-xl bg-slate-50 p-4 dark:bg-slate-800/70">
                <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
                  Capacidade cadastrada
                </p>
                <p className="mt-1 text-3xl font-bold tracking-tight text-slate-900 dark:text-white">
                  {shelter.capacidade.toLocaleString("pt-BR")}
                  <span className="ml-2 text-sm font-medium text-slate-500 dark:text-slate-400">
                    pessoas
                  </span>
                </p>
              </div>
            </article>
          ))}
        </section>
      )}

      {isFormOpen && (
        <AbrigoForm
          abrigos={abrigos}
          onClose={() => setIsFormOpen(false)}
          onSubmit={handleCreateAbrigo}
          isSaving={isSaving}
          submitError={createError}
        />
      )}
    </main>
  );
}

export default AbrigosPage;
