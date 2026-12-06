import type { ReactNode } from "react";
import { RefreshCw } from "lucide-react";

interface OperationalPageHeaderProps {
  eyebrow: string;
  title: string;
  description: string;
  icon: ReactNode;
  action?: ReactNode;
  loading?: boolean;
  onRefresh?: () => void;
}

export function OperationalPageHeader({
  eyebrow,
  title,
  description,
  icon,
  action,
  loading = false,
  onRefresh,
}: OperationalPageHeaderProps) {
  return (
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
            {icon}
            {eyebrow}
          </div>
          <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">{title}</h1>
          <p className="mt-2 max-w-xl text-sm leading-6 text-slate-300 sm:text-base">
            {description}
          </p>
        </div>

        {(action || onRefresh) && (
          <div className="flex flex-wrap items-center gap-2 self-start sm:self-auto">
            {action}
            {onRefresh && (
              <button
                type="button"
                onClick={onRefresh}
                disabled={loading}
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-white px-4 py-2.5 text-sm font-semibold text-slate-900 shadow-sm transition hover:bg-cyan-50 disabled:cursor-not-allowed disabled:opacity-60"
              >
                <RefreshCw size={15} className={loading ? "animate-spin" : ""} />
                {loading ? "Atualizando" : "Atualizar"}
              </button>
            )}
          </div>
        )}
      </div>
    </section>
  );
}
