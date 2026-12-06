import type { UltimoAlerta } from "../../services/dashboardService";

interface AlertListProps {
  alertas: UltimoAlerta[];
}

const nivelColors: Record<string, string> = {
  Baixo: "bg-blue-100 text-blue-800",
  Moderado: "bg-yellow-100 text-yellow-800",
  Alto: "bg-orange-100 text-orange-800",
  Crítico: "bg-red-100 text-red-800",
  Critico: "bg-red-100 text-red-800",
};

export const AlertList = ({ alertas }: AlertListProps) => {
  if (alertas.length === 0) {
    return (
      <div className="rounded-xl border border-dashed border-slate-200 px-4 py-8 text-center text-sm text-slate-500 dark:border-slate-700 dark:text-slate-400">
        Nenhum alerta recente.
      </div>
    );
  }

  return (
    <ul className="divide-y divide-slate-100 dark:divide-slate-800">
      {alertas.map((a) => (
        <li key={a.id} className="flex items-center justify-between gap-3 py-3 first:pt-0 last:pb-0">
          <div className="min-w-0">
            <p className="truncate text-sm font-semibold text-slate-800 dark:text-slate-100">
              {a.alerta}
            </p>
            <p className="mt-1 truncate text-xs text-slate-500 dark:text-slate-400">
              {a.cidade} · {a.tempo}
            </p>
          </div>
          <span
            className={`shrink-0 rounded-full px-2.5 py-1 text-[11px] font-semibold ${
              nivelColors[a.nivel] ||
              "bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-300"
            }`}
          >
            {a.nivel}
          </span>
        </li>
      ))}
    </ul>
  );
};
