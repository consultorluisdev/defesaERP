import {
  ArrowRight,
  BellRing,
  Building2,
  Camera,
  CheckCircle2,
  ClipboardCheck,
  Cloud,
  FileText,
  LockKeyhole,
  MapPinned,
  Monitor,
  Smartphone,
  TriangleAlert,
  Truck,
  UsersRound,
} from "lucide-react";
import { Link } from "react-router-dom";
import { OperationalPageHeader } from "../../components/Shared/OperationalPageHeader";

const modules = [
  {
    name: "Ocorrências",
    description: "Consultar e registrar atendimentos em campo.",
    Icon: TriangleAlert,
  },
  {
    name: "Vistorias",
    description: "Preencher vistorias e anexar evidências.",
    Icon: ClipboardCheck,
  },
  {
    name: "Alertas",
    description: "Receber avisos operacionais e notificações.",
    Icon: BellRing,
  },
  {
    name: "Monitoramento",
    description: "Acompanhar riscos, mapas e informações do local.",
    Icon: MapPinned,
  },
  {
    name: "Documentos",
    description: "Consultar relatórios e documentos da operação.",
    Icon: FileText,
  },
  {
    name: "Equipes",
    description: "Visualizar equipes e informações de atendimento.",
    Icon: UsersRound,
  },
];

const integrationPoints = [
  { name: "Autenticação", destination: "Acesso e sessão do usuário", Icon: LockKeyhole },
  { name: "Ocorrências e vistorias", destination: "Registros operacionais", Icon: ClipboardCheck },
  { name: "Alertas", destination: "Avisos e notificações", Icon: BellRing },
  { name: "Mapas e localização", destination: "Monitoramento em campo", Icon: MapPinned },
  { name: "Fotos e documentos", destination: "Anexos enviados pelo aplicativo", Icon: Camera },
];

const roadmap = [
  { phase: "01", title: "Fundação", detail: "Navegação, identidade visual e autenticação." },
  { phase: "02", title: "Operação", detail: "Ocorrências, vistorias e consulta de equipes." },
  { phase: "03", title: "Conectividade", detail: "Notificações, mapas e envio de anexos." },
];

const appQuickActions = [
  { label: "Nova ocorrência", Icon: TriangleAlert },
  { label: "Fazer vistoria", Icon: ClipboardCheck },
  { label: "Ver alertas", Icon: BellRing },
  { label: "Abrir mapa", Icon: MapPinned },
];

export function AppAdminPage() {
  return (
    <div className="space-y-6 p-4 sm:p-6">
      <OperationalPageHeader
        eyebrow="Aplicativo móvel · demonstração"
        title="Admin do App"
        description="Visão proposta do aplicativo DefesaERP e dos pontos de integração com a plataforma web."
        icon={<Smartphone size={15} />}
        action={
          <span className="inline-flex items-center gap-2 rounded-xl border border-amber-300/20 bg-amber-300/10 px-3.5 py-2.5 text-xs font-semibold text-amber-100">
            <span className="h-2 w-2 rounded-full bg-amber-300" />
            Protótipo demonstrativo
          </span>
        }
      />

      <section
        aria-label="Resumo do aplicativo demonstrativo"
        className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4"
      >
        {[
          ["Módulos previstos", "06", "Operações essenciais em campo"],
          ["Pontos de integração", "05", "Serviços previstos da plataforma"],
          ["Plataformas alvo", "iOS + Android", "Uma experiência móvel"],
          ["Estado atual", "Protótipo", "Integrações reais não configuradas"],
        ].map(([label, value, detail]) => (
          <article
            key={label}
            className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900"
          >
            <p className="text-sm font-medium text-slate-500 dark:text-slate-400">{label}</p>
            <p className="mt-2 text-2xl font-bold tracking-tight text-slate-900 dark:text-white">
              {value}
            </p>
            <p className="mt-2 text-xs text-slate-500 dark:text-slate-400">{detail}</p>
          </article>
        ))}
      </section>

      <div className="grid items-start gap-5 xl:grid-cols-[minmax(0,1.4fr)_minmax(280px,0.7fr)]">
        <section
          aria-labelledby="app-integration-title"
          className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900 sm:p-6"
        >
          <div className="mb-6">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-cyan-700 dark:text-cyan-300">
              Arquitetura prevista
            </p>
            <h2
              id="app-integration-title"
              className="mt-1 text-lg font-bold text-slate-900 dark:text-white"
            >
              Onde o aplicativo se conecta
            </h2>
            <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
              O app móvel será a interface de campo; os dados serão trocados com os serviços do
              DefesaERP.
            </p>
          </div>

          <div className="grid gap-3 md:grid-cols-[1fr_auto_1fr_auto_1fr] md:items-center">
            <div className="rounded-xl border border-cyan-200 bg-cyan-50 p-4 dark:border-cyan-900/60 dark:bg-cyan-950/30">
              <span className="mb-3 inline-flex rounded-lg bg-cyan-100 p-2 text-cyan-700 dark:bg-cyan-400/10 dark:text-cyan-300">
                <Smartphone size={19} aria-hidden="true" />
              </span>
              <h3 className="text-sm font-bold text-slate-900 dark:text-white">Aplicativo móvel</h3>
              <p className="mt-1 text-xs leading-5 text-slate-600 dark:text-slate-400">
                Android e iOS para uso das equipes em campo.
              </p>
            </div>
            <ArrowRight
              size={18}
              className="mx-auto hidden text-slate-400 md:block"
              aria-hidden="true"
            />
            <div className="rounded-xl border border-orange-200 bg-orange-50 p-4 dark:border-orange-900/60 dark:bg-orange-950/20">
              <span className="mb-3 inline-flex rounded-lg bg-orange-100 p-2 text-orange-700 dark:bg-orange-400/10 dark:text-orange-300">
                <Cloud size={19} aria-hidden="true" />
              </span>
              <h3 className="text-sm font-bold text-slate-900 dark:text-white">API DefesaERP</h3>
              <p className="mt-1 text-xs leading-5 text-slate-600 dark:text-slate-400">
                Autenticação e serviços para sincronizar os registros.
              </p>
            </div>
            <ArrowRight
              size={18}
              className="mx-auto hidden text-slate-400 md:block"
              aria-hidden="true"
            />
            <div className="rounded-xl border border-violet-200 bg-violet-50 p-4 dark:border-violet-900/60 dark:bg-violet-950/20">
              <span className="mb-3 inline-flex rounded-lg bg-violet-100 p-2 text-violet-700 dark:bg-violet-400/10 dark:text-violet-300">
                <Monitor size={19} aria-hidden="true" />
              </span>
              <h3 className="text-sm font-bold text-slate-900 dark:text-white">Painel web</h3>
              <p className="mt-1 text-xs leading-5 text-slate-600 dark:text-slate-400">
                Dados recebidos aparecem para gestão e acompanhamento.
              </p>
            </div>
          </div>
          <div className="mt-4 flex items-center gap-2 rounded-xl border border-amber-300/20 bg-amber-300/10 px-3.5 py-3 text-xs leading-5 text-amber-800 dark:text-amber-100">
            <CheckCircle2 size={15} className="shrink-0" aria-hidden="true" />
            Fluxo ilustrativo. O aplicativo ainda não está conectado à API.
          </div>
        </section>

        <section
          aria-labelledby="app-preview-title"
          className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900"
        >
          <div className="mb-4">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-slate-500 dark:text-slate-400">
              Prévia conceitual
            </p>
            <h2
              id="app-preview-title"
              className="mt-1 text-lg font-bold text-slate-900 dark:text-white"
            >
              Tela inicial do app
            </h2>
          </div>
          <div className="mx-auto max-w-[250px] rounded-[2rem] border-[6px] border-slate-800 bg-slate-950 p-2 shadow-xl dark:border-slate-700">
            <div className="min-h-[320px] overflow-hidden rounded-[1.4rem] bg-slate-50 dark:bg-slate-900">
              <div className="bg-gradient-to-br from-slate-950 to-slate-800 px-4 pb-5 pt-4 text-white">
                <div className="flex items-center justify-between">
                  <span className="text-[11px] font-bold tracking-wide">DEFESAERP</span>
                  <BellRing size={14} className="text-orange-300" aria-hidden="true" />
                </div>
                <p className="mt-5 text-[11px] text-slate-300">Bom dia, equipe</p>
                <h3 className="mt-1 text-lg font-bold">Painel de campo</h3>
              </div>
              <div className="space-y-3 p-3">
                <div className="rounded-xl border border-slate-200 bg-white p-3 dark:border-slate-700 dark:bg-slate-800">
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] font-semibold text-slate-500 dark:text-slate-400">
                      Ocorrências abertas
                    </span>
                    <TriangleAlert size={14} className="text-orange-500" aria-hidden="true" />
                  </div>
                  <p className="mt-1 text-xl font-bold text-slate-900 dark:text-white">04</p>
                </div>
                <div className="grid grid-cols-2 gap-2">
                  {appQuickActions.map(({ label, Icon }) => (
                    <div
                      key={label}
                      className="rounded-xl border border-slate-200 bg-white p-2.5 dark:border-slate-700 dark:bg-slate-800"
                    >
                      <Icon size={15} className="text-cyan-600 dark:text-cyan-300" aria-hidden="true" />
                      <p className="mt-2 text-[9px] font-semibold text-slate-700 dark:text-slate-200">
                        {label}
                      </p>
                    </div>
                  ))}
                </div>
                <p className="px-1 text-center text-[9px] text-slate-400">
                  Conceito visual para demonstração
                </p>
              </div>
            </div>
          </div>
        </section>
      </div>

      <div className="grid items-start gap-5 xl:grid-cols-[minmax(0,1fr)_minmax(280px,0.7fr)]">
        <section
          aria-labelledby="app-registration-title"
          className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900"
        >
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-slate-500 dark:text-slate-400">
            Módulos operacionais
          </p>
          <h2
            id="app-registration-title"
            className="mt-1 text-lg font-bold text-slate-900 dark:text-white"
          >
            Cadastros
          </h2>
          <p className="mt-1 text-sm leading-5 text-slate-500 dark:text-slate-400">
            Acesse os cadastros existentes no painel DefesaERP.
          </p>
          <div className="mt-5 space-y-3">
            <Link
              to="/viaturas"
              className="flex items-center justify-between gap-3 rounded-xl border border-slate-200 bg-slate-50 px-4 py-3.5 text-sm font-semibold text-slate-800 transition hover:border-cyan-300 hover:bg-cyan-50 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100 dark:hover:border-cyan-800 dark:hover:bg-cyan-950/30"
            >
              <span className="flex items-center gap-3">
                <span className="rounded-lg bg-cyan-400/10 p-2 text-cyan-700 dark:text-cyan-300">
                  <Truck size={17} aria-hidden="true" />
                </span>
                Cadastrar viatura
              </span>
              <ArrowRight size={16} className="text-slate-400" aria-hidden="true" />
            </Link>
            <Link
              to="/abrigo"
              className="flex items-center justify-between gap-3 rounded-xl border border-slate-200 bg-slate-50 px-4 py-3.5 text-sm font-semibold text-slate-800 transition hover:border-cyan-300 hover:bg-cyan-50 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100 dark:hover:border-cyan-800 dark:hover:bg-cyan-950/30"
            >
              <span className="flex items-center gap-3">
                <span className="rounded-lg bg-orange-400/10 p-2 text-orange-700 dark:text-orange-300">
                  <Building2 size={17} aria-hidden="true" />
                </span>
                Cadastrar abrigo
              </span>
              <ArrowRight size={16} className="text-slate-400" aria-hidden="true" />
            </Link>
          </div>
          <div className="mt-4 rounded-xl border border-amber-300/20 bg-amber-300/10 px-3.5 py-3 text-xs leading-5 text-amber-800 dark:text-amber-100">
            Os atalhos abrem os módulos reais do painel. A integração direta pelo app ainda está
            planejada.
          </div>
        </section>
      </div>

      <div className="grid items-start gap-5 xl:grid-cols-[minmax(0,1.2fr)_minmax(300px,0.8fr)]">
        <section
          aria-labelledby="app-modules-title"
          className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900"
        >
          <div className="mb-4">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-cyan-700 dark:text-cyan-300">
              Funcionalidades previstas
            </p>
            <h2 id="app-modules-title" className="mt-1 text-lg font-bold text-slate-900 dark:text-white">
              Módulos do aplicativo
            </h2>
          </div>
          <div className="grid gap-3 sm:grid-cols-2">
            {modules.map(({ name, description, Icon }) => (
              <article
                key={name}
                className="flex gap-3 rounded-xl border border-slate-200 bg-slate-50/70 p-3.5 dark:border-slate-800 dark:bg-slate-950/50"
              >
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-cyan-400/10 text-cyan-700 dark:text-cyan-300">
                  <Icon size={17} aria-hidden="true" />
                </span>
                <div>
                  <h3 className="text-sm font-semibold text-slate-800 dark:text-slate-100">{name}</h3>
                  <p className="mt-1 text-xs leading-5 text-slate-500 dark:text-slate-400">
                    {description}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section
          aria-labelledby="app-roadmap-title"
          className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900"
        >
          <div className="mb-4">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-slate-500 dark:text-slate-400">
              Etapas sugeridas
            </p>
            <h2 id="app-roadmap-title" className="mt-1 text-lg font-bold text-slate-900 dark:text-white">
              Caminho de integração
            </h2>
          </div>
          <ol className="space-y-4">
            {roadmap.map((item, index) => (
              <li key={item.phase} className="flex gap-3">
                <div className="flex flex-col items-center">
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-slate-100 text-xs font-bold text-slate-600 dark:bg-slate-800 dark:text-slate-300">
                    {item.phase}
                  </span>
                  {index < roadmap.length - 1 && (
                    <span className="mt-2 w-px flex-1 bg-slate-200 dark:bg-slate-800" />
                  )}
                </div>
                <div className="pb-2">
                  <h3 className="text-sm font-semibold text-slate-800 dark:text-slate-100">
                    {item.title}
                  </h3>
                  <p className="mt-1 text-xs leading-5 text-slate-500 dark:text-slate-400">
                    {item.detail}
                  </p>
                </div>
              </li>
            ))}
          </ol>
        </section>
      </div>

      <section
        aria-labelledby="app-integrations-title"
        className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm dark:border-slate-800 dark:bg-slate-900"
      >
        <div className="border-b border-slate-100 p-5 dark:border-slate-800">
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-slate-500 dark:text-slate-400">
            Mapa de serviços
          </p>
          <h2 id="app-integrations-title" className="mt-1 text-lg font-bold text-slate-900 dark:text-white">
            Integrações previstas
          </h2>
        </div>
        <div className="grid gap-px bg-slate-100 sm:grid-cols-2 xl:grid-cols-5 dark:bg-slate-800">
          {integrationPoints.map(({ name, destination, Icon }) => (
            <article key={name} className="bg-white p-4 dark:bg-slate-900">
              <div className="flex items-center gap-2 text-cyan-700 dark:text-cyan-300">
                <Icon size={16} aria-hidden="true" />
                <h3 className="text-xs font-bold">{name}</h3>
              </div>
              <p className="mt-2 text-xs leading-5 text-slate-500 dark:text-slate-400">
                {destination}
              </p>
              <p className="mt-3 text-[10px] font-semibold uppercase tracking-wide text-amber-700 dark:text-amber-300">
                A integrar
              </p>
            </article>
          ))}
        </div>
        <div className="border-t border-slate-100 px-5 py-3 text-xs text-slate-500 dark:border-slate-800 dark:text-slate-400">
          Visão de planejamento. Nenhuma integração ou sincronização está ativa nesta demonstração.
        </div>
      </section>
    </div>
  );
}
