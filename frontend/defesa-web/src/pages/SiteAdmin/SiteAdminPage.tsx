import {
  CheckCircle2,
  Clock3,
  Eye,
  FileText,
  Globe2,
  Mail,
  MousePointerClick,
  UsersRound,
} from "lucide-react";
import { OperationalPageHeader } from "../../components/Shared/OperationalPageHeader";

const pages = [
  { title: "Página inicial", path: "/", status: "Publicada", updated: "Hoje, 09:42" },
  { title: "A Defesa Civil", path: "/institucional", status: "Publicada", updated: "Ontem, 16:10" },
  { title: "Serviços ao cidadão", path: "/servicos", status: "Publicada", updated: "02 dez, 11:35" },
  { title: "Prevenção e alertas", path: "/prevencao", status: "Rascunho", updated: "01 dez, 14:20" },
];

const messages = [
  {
    initials: "AM",
    name: "Ana Martins",
    subject: "Informações sobre atendimento",
    time: "Hoje, 10:42",
    status: "Novo",
  },
  {
    initials: "JR",
    name: "João Ribeiro",
    subject: "Cadastro de instituição",
    time: "Hoje, 09:18",
    status: "Em análise",
  },
  {
    initials: "DC",
    name: "Contato institucional",
    subject: "Proposta de parceria",
    time: "Ontem, 16:05",
    status: "Respondido",
  },
];

const weeklyVisits = [
  { day: "Seg", height: 45 },
  { day: "Ter", height: 68 },
  { day: "Qua", height: 54 },
  { day: "Qui", height: 82 },
  { day: "Sex", height: 62 },
  { day: "Sáb", height: 36 },
  { day: "Dom", height: 48 },
];

const messageStatusStyles: Record<string, string> = {
  Novo: "bg-orange-400/10 text-orange-700 dark:text-orange-200",
  "Em análise": "bg-cyan-400/10 text-cyan-700 dark:text-cyan-200",
  Respondido: "bg-emerald-400/10 text-emerald-700 dark:text-emerald-200",
};

export function SiteAdminPage() {
  return (
    <div className="space-y-6 p-4 sm:p-6">
      <OperationalPageHeader
        eyebrow="Gestão do portal · demonstração"
        title="Admin do Site"
        description="Acompanhe o conteúdo publicado, os acessos e as mensagens recebidas pelo portal institucional."
        icon={<Globe2 size={15} />}
        action={
          <span className="inline-flex items-center gap-2 rounded-xl border border-amber-300/20 bg-amber-300/10 px-3.5 py-2.5 text-xs font-semibold text-amber-100">
            <span className="h-2 w-2 rounded-full bg-amber-300" />
            Ambiente demonstrativo
          </span>
        }
      />

      <section aria-label="Indicadores do site demonstrativo" className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {[
          {
            label: "Acessos neste mês",
            value: "8.420",
            detail: "+12,8% em relação ao mês passado",
            Icon: Eye,
            color: "text-cyan-300",
            background: "bg-cyan-400/10",
          },
          {
            label: "Mensagens recebidas",
            value: "37",
            detail: "5 aguardando atendimento",
            Icon: Mail,
            color: "text-violet-300",
            background: "bg-violet-400/10",
          },
          {
            label: "Páginas publicadas",
            value: "6 de 8",
            detail: "2 conteúdos em preparação",
            Icon: FileText,
            color: "text-amber-300",
            background: "bg-amber-400/10",
          },
          {
            label: "Cliques em serviços",
            value: "1.284",
            detail: "No período dos últimos 30 dias",
            Icon: MousePointerClick,
            color: "text-emerald-300",
            background: "bg-emerald-400/10",
          },
        ].map(({ label, value, detail, Icon, color, background }) => (
          <article
            key={label}
            className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900"
          >
            <div className="flex items-start justify-between gap-3">
              <div>
                <p className="text-sm font-medium text-slate-500 dark:text-slate-400">{label}</p>
                <p className="mt-2 text-3xl font-bold tracking-tight text-slate-900 dark:text-white">
                  {value}
                </p>
              </div>
              <span className={`rounded-xl p-2.5 ${background} ${color}`}>
                <Icon size={19} aria-hidden="true" />
              </span>
            </div>
            <p className="mt-3 text-xs text-slate-500 dark:text-slate-400">{detail}</p>
          </article>
        ))}
      </section>

      <div className="grid gap-5 xl:grid-cols-[minmax(0,1.35fr)_minmax(320px,0.8fr)]">
        <section
          aria-labelledby="site-pages-title"
          className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm dark:border-slate-800 dark:bg-slate-900"
        >
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 p-5 dark:border-slate-800">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-slate-500 dark:text-slate-400">
                Conteúdo institucional
              </p>
              <h2 id="site-pages-title" className="mt-1 text-lg font-bold text-slate-900 dark:text-white">
                Páginas do site
              </h2>
            </div>
            <span className="rounded-full border border-emerald-300/20 bg-emerald-400/10 px-3 py-1 text-xs font-semibold text-emerald-700 dark:text-emerald-200">
              <CheckCircle2 size={13} className="mr-1 inline" aria-hidden="true" />
              Prévia simulada
            </span>
          </div>
          <div className="divide-y divide-slate-100 dark:divide-slate-800">
            {pages.map((page) => (
              <article key={page.path} className="flex flex-wrap items-center justify-between gap-3 px-5 py-4">
                <div className="flex min-w-0 items-center gap-3">
                  <span className="rounded-xl bg-slate-100 p-2.5 text-slate-500 dark:bg-slate-800 dark:text-slate-300">
                    <FileText size={17} aria-hidden="true" />
                  </span>
                  <div className="min-w-0">
                    <h3 className="truncate text-sm font-semibold text-slate-800 dark:text-slate-100">
                      {page.title}
                    </h3>
                    <p className="mt-0.5 truncate text-xs text-slate-500 dark:text-slate-400">
                      {page.path} · Atualizada {page.updated}
                    </p>
                  </div>
                </div>
                <span
                  className={`rounded-full px-2.5 py-1 text-[11px] font-semibold ${
                    page.status === "Publicada"
                      ? "bg-emerald-400/10 text-emerald-700 dark:text-emerald-200"
                      : "bg-amber-400/10 text-amber-700 dark:text-amber-200"
                  }`}
                >
                  {page.status}
                </span>
              </article>
            ))}
          </div>
          <p className="border-t border-slate-100 px-5 py-3 text-xs text-slate-500 dark:border-slate-800 dark:text-slate-400">
            Conteúdo e status apresentados apenas para fins de demonstração.
          </p>
        </section>

        <section
          aria-labelledby="site-visits-title"
          className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900"
        >
          <div className="flex items-start justify-between gap-3">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-slate-500 dark:text-slate-400">
                Últimos sete dias
              </p>
              <h2 id="site-visits-title" className="mt-1 text-lg font-bold text-slate-900 dark:text-white">
                Acessos ao portal
              </h2>
            </div>
            <span className="rounded-xl bg-cyan-400/10 p-2.5 text-cyan-600 dark:text-cyan-300">
              <UsersRound size={18} aria-hidden="true" />
            </span>
          </div>
          <div
            role="img"
            aria-label="Gráfico ilustrativo de acessos por dia da semana"
            className="mt-6 flex h-36 items-end justify-between gap-2"
          >
            {weeklyVisits.map((day) => (
              <div key={day.day} className="flex h-full flex-1 flex-col items-center justify-end gap-2">
                <div className="flex h-full w-full items-end rounded-t-md bg-slate-100 dark:bg-slate-800/70">
                  <div
                    className="w-full rounded-t-md bg-gradient-to-t from-cyan-600 to-cyan-400"
                    style={{ height: `${day.height}%` }}
                  />
                </div>
                <span className="text-[10px] font-medium text-slate-500 dark:text-slate-400">
                  {day.day}
                </span>
              </div>
            ))}
          </div>
          <p className="mt-4 flex items-center gap-1.5 text-xs text-slate-500 dark:text-slate-400">
            <Clock3 size={13} aria-hidden="true" />
            Estatísticas fictícias para apresentação.
          </p>
        </section>
      </div>

      <section
        aria-labelledby="site-messages-title"
        className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm dark:border-slate-800 dark:bg-slate-900"
      >
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 p-5 dark:border-slate-800">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-slate-500 dark:text-slate-400">
              Formulário de contato
            </p>
            <h2 id="site-messages-title" className="mt-1 text-lg font-bold text-slate-900 dark:text-white">
              Mensagens recentes do site
            </h2>
          </div>
          <span className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 px-3 py-2 text-xs font-medium text-slate-500 dark:border-slate-700 dark:text-slate-400">
            <Mail size={14} aria-hidden="true" />
            Caixa demonstrativa
          </span>
        </div>
        <div className="divide-y divide-slate-100 dark:divide-slate-800">
          {messages.map((message) => (
            <article key={message.name} className="flex flex-wrap items-center justify-between gap-3 px-5 py-4">
              <div className="flex min-w-0 items-center gap-3">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-slate-100 text-xs font-bold text-slate-600 dark:bg-slate-800 dark:text-slate-300">
                  {message.initials}
                </span>
                <div className="min-w-0">
                  <h3 className="text-sm font-semibold text-slate-800 dark:text-slate-100">
                    {message.name}
                  </h3>
                  <p className="mt-0.5 truncate text-xs text-slate-500 dark:text-slate-400">
                    {message.subject}
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-3 pl-12 sm:pl-0">
                <span className="text-xs text-slate-500 dark:text-slate-400">{message.time}</span>
                <span
                  className={`rounded-full px-2.5 py-1 text-[11px] font-semibold ${messageStatusStyles[message.status]}`}
                >
                  {message.status}
                </span>
              </div>
            </article>
          ))}
        </div>
        <div className="border-t border-slate-100 px-5 py-3 text-xs text-slate-500 dark:border-slate-800 dark:text-slate-400">
          Mensagens e remetentes são fictícios. Nenhum dado real do site é carregado.
        </div>
      </section>

      <div className="flex items-center gap-2 rounded-2xl border border-amber-300/20 bg-amber-300/10 px-4 py-3 text-xs leading-5 text-amber-800 dark:text-amber-100">
        <Globe2 size={15} className="shrink-0" aria-hidden="true" />
        Painel demonstrativo — estatísticas, páginas e mensagens são exemplos e não refletem um site conectado.
      </div>
    </div>
  );
}
