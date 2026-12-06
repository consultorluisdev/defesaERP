import { useMemo, useState } from "react";
import { ArrowUpRight, MapPin, RadioTower } from "lucide-react";
import { Link } from "react-router-dom";
import type { Risco } from "../../types/risco";

interface RiskRadarProps {
  risks: Risco[];
  loading: boolean;
  error: string | null;
}

const riskLevel = (value: string) =>
  value
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase();

const markerColors: Record<string, string> = {
  baixo: "bg-emerald-400 ring-emerald-300/30",
  moderado: "bg-amber-400 ring-amber-300/30",
  alto: "bg-orange-400 ring-orange-300/30",
  critico: "bg-rose-400 ring-rose-300/30",
};

const levelStyles: Record<string, string> = {
  baixo: "text-emerald-300",
  moderado: "text-amber-300",
  alto: "text-orange-300",
  critico: "text-rose-300",
};

const parseCoordinate = (value?: string | null) => {
  if (!value) return null;
  const coordinate = Number.parseFloat(value.trim().replace(",", "."));
  return Number.isFinite(coordinate) ? coordinate : null;
};

export function RiskRadar({ risks, loading, error }: RiskRadarProps) {
  const [selectedRiskId, setSelectedRiskId] = useState<number | null>(null);

  const locatedRisks = useMemo(() => {
    const withCoordinates = risks.flatMap((risk) => {
      const latitude = parseCoordinate(risk.latitude);
      const longitude = parseCoordinate(risk.longitude);
      if (
        latitude === null ||
        longitude === null ||
        latitude < -90 ||
        latitude > 90 ||
        longitude < -180 ||
        longitude > 180
      ) {
        return [];
      }

      return [{ risk, latitude, longitude }];
    });

    if (withCoordinates.length === 0) return [];

    const latitudes = withCoordinates.map(({ latitude }) => latitude);
    const longitudes = withCoordinates.map(({ longitude }) => longitude);
    const minLatitude = Math.min(...latitudes);
    const maxLatitude = Math.max(...latitudes);
    const minLongitude = Math.min(...longitudes);
    const maxLongitude = Math.max(...longitudes);

    return withCoordinates.map((point) => ({
      ...point,
      x:
        minLongitude === maxLongitude
          ? 50
          : 10 + ((point.longitude - minLongitude) / (maxLongitude - minLongitude)) * 80,
      y:
        minLatitude === maxLatitude
          ? 50
          : 10 + ((maxLatitude - point.latitude) / (maxLatitude - minLatitude)) * 80,
    }));
  }, [risks]);

  const levelCounts = useMemo(
    () =>
      risks.reduce<Record<string, number>>((counts, risk) => {
        const level = riskLevel(risk.nivel);
        counts[level] = (counts[level] ?? 0) + 1;
        return counts;
      }, {}),
    [risks],
  );

  const selectedRisk = locatedRisks.find(({ risk }) => risk.id === selectedRiskId)?.risk;
  const riskForDetails = selectedRisk ?? locatedRisks[0]?.risk;

  return (
    <section className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm dark:border-slate-800 dark:bg-slate-900">
      <div className="flex flex-wrap items-start justify-between gap-4 p-5 pb-4">
        <div>
          <div className="flex items-center gap-2 text-cyan-700 dark:text-cyan-300">
            <RadioTower size={17} />
            <p className="text-xs font-semibold uppercase tracking-[0.14em]">
              Monitoramento geográfico
            </p>
          </div>
          <h2 className="mt-1 text-lg font-bold text-slate-900 dark:text-white">
            Radar de riscos ativos
          </h2>
        </div>
        <Link
          to="/riscos"
          className="inline-flex items-center gap-1 rounded-lg px-2 py-1 text-xs font-semibold text-cyan-700 transition hover:bg-cyan-50 dark:text-cyan-300 dark:hover:bg-cyan-400/10"
        >
          Ver riscos
          <ArrowUpRight size={14} />
        </Link>
      </div>

      <div className="px-5 pb-5">
        <div className="relative h-[290px] overflow-hidden rounded-xl border border-slate-800 bg-[#071421] sm:h-[330px]">
          <div
            aria-hidden="true"
            className="absolute inset-0 opacity-40"
            style={{
              backgroundImage:
                "linear-gradient(rgba(71, 111, 130, .2) 1px, transparent 1px), linear-gradient(90deg, rgba(71, 111, 130, .2) 1px, transparent 1px)",
              backgroundSize: "36px 36px",
            }}
          />
          <div
            aria-hidden="true"
            className="absolute left-1/2 top-1/2 aspect-square w-[72%] -translate-x-1/2 -translate-y-1/2 rounded-full border border-cyan-300/15"
          />
          <div
            aria-hidden="true"
            className="absolute left-1/2 top-1/2 aspect-square w-[48%] -translate-x-1/2 -translate-y-1/2 rounded-full border border-cyan-300/15"
          />
          <div
            aria-hidden="true"
            className="absolute left-1/2 top-1/2 aspect-square w-[24%] -translate-x-1/2 -translate-y-1/2 rounded-full border border-cyan-300/15"
          />
          <div
            aria-hidden="true"
            className="absolute left-1/2 top-0 h-full w-px bg-cyan-300/10"
          />
          <div
            aria-hidden="true"
            className="absolute left-0 top-1/2 h-px w-full bg-cyan-300/10"
          />
          <div
            aria-hidden="true"
            className="absolute left-1/2 top-1/2 h-2 w-2 -translate-x-1/2 -translate-y-1/2 rounded-full bg-cyan-300/70 shadow-[0_0_16px_rgba(103,232,249,.7)]"
          />

          <div className="absolute left-3 top-3 flex items-center gap-2 rounded-lg border border-white/10 bg-slate-950/70 px-2.5 py-1.5 text-[10px] font-medium uppercase tracking-wide text-slate-300 backdrop-blur">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
            {loading ? "Sincronizando" : `${locatedRisks.length} pontos localizados`}
          </div>

          {locatedRisks.map(({ risk, x, y }) => {
            const level = riskLevel(risk.nivel);
            const selected = risk.id === riskForDetails?.id;

            return (
              <button
                key={risk.id}
                type="button"
                onClick={() => setSelectedRiskId(risk.id)}
                aria-label={`Ver risco ${risk.titulo}, nível ${risk.nivel}, em ${risk.cidade}`}
                aria-pressed={selected}
                title={`${risk.titulo} · ${risk.nivel}`}
                className={`absolute z-10 flex h-8 w-8 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full transition hover:scale-110 focus:outline-none focus-visible:ring-2 focus-visible:ring-white ${
                  selected ? "bg-white/15" : ""
                }`}
                style={{ left: `${x}%`, top: `${y}%` }}
              >
                <span
                  className={`h-3 w-3 rounded-full ring-4 ${
                    markerColors[level] ?? "bg-slate-300 ring-slate-300/30"
                  }`}
                />
              </button>
            );
          })}

          {!loading && locatedRisks.length === 0 && (
            <div className="absolute inset-0 flex items-center justify-center px-6 text-center">
              <div className="max-w-xs">
                <MapPin className="mx-auto mb-2 text-cyan-300/70" size={22} />
                <p className="text-sm font-semibold text-white">
                  Nenhum risco com coordenadas válidas
                </p>
                <p className="mt-1 text-xs leading-5 text-slate-400">
                  Cadastre latitude e longitude para posicionar os riscos neste radar.
                </p>
              </div>
            </div>
          )}

          {loading && risks.length === 0 && (
            <div className="absolute inset-0 flex items-center justify-center bg-slate-950/35 text-sm text-slate-300">
              Carregando riscos...
            </div>
          )}

          <div className="absolute bottom-3 left-3 right-3 flex flex-wrap items-center justify-between gap-2">
            <p className="text-[10px] text-slate-400">
              Posição relativa às coordenadas cadastradas
            </p>
            <div className="flex flex-wrap gap-2 text-[10px] font-medium">
              {["Baixo", "Moderado", "Alto", "Crítico"].map((label) => {
                const level = riskLevel(label);
                return (
                  <span key={label} className={`inline-flex items-center gap-1 ${levelStyles[level]}`}>
                    <span
                      className={`h-1.5 w-1.5 rounded-full ${
                        markerColors[level]?.split(" ")[0] ?? "bg-slate-300"
                      }`}
                    />
                    {label} {levelCounts[level] ?? 0}
                  </span>
                );
              })}
            </div>
          </div>
        </div>

        {error ? (
          <p role="alert" className="mt-3 text-xs text-rose-600 dark:text-rose-300">
            {error}
          </p>
        ) : riskForDetails ? (
          <div className="mt-3 flex items-center justify-between gap-3 rounded-xl bg-slate-50 px-3.5 py-3 dark:bg-slate-800/70">
            <div className="min-w-0">
              <p className="truncate text-sm font-semibold text-slate-800 dark:text-slate-100">
                {riskForDetails.titulo}
              </p>
              <p className="mt-0.5 truncate text-xs text-slate-500 dark:text-slate-400">
                {riskForDetails.cidade}
                {riskForDetails.bairro ? ` · ${riskForDetails.bairro}` : ""}
              </p>
            </div>
            <span
              className={`shrink-0 text-xs font-bold ${
                levelStyles[riskLevel(riskForDetails.nivel)] ??
                "text-slate-600 dark:text-slate-300"
              }`}
            >
              {riskForDetails.nivel}
            </span>
          </div>
        ) : risks.length > 0 ? (
          <p className="mt-3 text-xs text-slate-500 dark:text-slate-400">
            {risks.length} risco(s) ativo(s) sem coordenadas válidas para localização.
          </p>
        ) : (
          <p className="mt-3 text-xs text-slate-500 dark:text-slate-400">
            Nenhum risco ativo cadastrado.
          </p>
        )}
      </div>
    </section>
  );
}
