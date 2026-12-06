import type { ReactNode } from "react";

interface StatCardProps {
  title: string;
  value: number | string;
  icon: ReactNode;
  color: "blue" | "orange" | "green" | "red" | "purple" | "yellow";
  subtitle?: string;
}

const colorClasses = {
  blue: "bg-sky-50 text-sky-700 dark:bg-sky-400/10 dark:text-sky-300",
  orange: "bg-orange-50 text-orange-700 dark:bg-orange-400/10 dark:text-orange-300",
  green: "bg-emerald-50 text-emerald-700 dark:bg-emerald-400/10 dark:text-emerald-300",
  red: "bg-rose-50 text-rose-700 dark:bg-rose-400/10 dark:text-rose-300",
  purple: "bg-violet-50 text-violet-700 dark:bg-violet-400/10 dark:text-violet-300",
  yellow: "bg-amber-50 text-amber-700 dark:bg-amber-400/10 dark:text-amber-300",
};

export const StatCard = ({ title, value, icon, color, subtitle }: StatCardProps) => {
  return (
    <div className="group relative overflow-hidden rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md dark:border-slate-800 dark:bg-slate-900">
      <div className="flex items-start justify-between gap-4">
        <div className="min-w-0">
          <p className="text-sm font-medium text-slate-500 dark:text-slate-400">{title}</p>
          <p className="mt-2 truncate text-3xl font-bold tracking-tight text-slate-900 dark:text-white">
            {value}
          </p>
          {subtitle && (
            <p className="mt-2 text-xs leading-5 text-slate-500 dark:text-slate-400">
              {subtitle}
            </p>
          )}
        </div>
        <div
          className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl ${colorClasses[color]}`}
        >
          {icon}
        </div>
      </div>
    </div>
  );
};
