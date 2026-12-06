import { Camera, ExternalLink, MapPin, Waves } from "lucide-react";
import RadarHeader from "../../components/Radar/RadarHeader";
import { WindyRadarPanel } from "../../components/Radar/WindyRadarPanel";
import CameraVisualPilot from "../../components/Radar/CameraVisualPilot";

const riverCameraUrl = "https://www.brusqueaovivo.com/cameras/sc/brusque/ponte-maluche-rio";
const riverCameraId = "ponte-maluche-rio";
const stateMonitoringUrl = "https://monitoramento.defesacivil.sc.gov.br/mapa";

const cameraLinks = [
    {
        id: "rotula-schlooser",
        name: "Rótula Schlooser",
        url: "https://www.brusqueaovivo.com/cameras/sc/brusque/rotula-schlooser",
        embedUrl: "https://www.brusqueaovivo.com/embed/a13ae27c-246c-42b7-9060-be6a620c008e",
    },
    {
        id: "mirante-santo-antonio",
        name: "Mirante Santo Antônio — Guabiruba",
        url: "https://www.brusqueaovivo.com/cameras/sc/guabiruba/mirante-santo-antonio",
        embedUrl: "https://www.brusqueaovivo.com/embed/a13ae43a-aa0d-4d35-afbc-4b4dcbf494c5",
    },
    {
        id: "medicao-defesa-civil-botuvera",
        name: "Medição Defesa Civil Brusque — Botuverá",
        url: "https://www.brusqueaovivo.com/cameras/sc/botuvera/medicao-defesa-civil-brusque",
        embedUrl: "https://www.brusqueaovivo.com/embed/a13ae600-2cbf-4b50-9274-8f5f53c9a98f",
    },
    {
        id: riverCameraId,
        name: "Ponte Maluche — Rio",
        url: riverCameraUrl,
        embedUrl: "https://www.brusqueaovivo.com/embed/a13ae6bd-62ce-4cfb-b605-3cf5d544f3fe",
    },
    {
        id: "ponte-maluche-guarani",
        name: "Ponte Maluche — Guarani",
        url: "https://www.brusqueaovivo.com/cameras/sc/brusque/ponte-maluche-guarani",
        embedUrl: "https://www.brusqueaovivo.com/embed/a13ae74b-319f-44c5-9e85-45cd681a2309",
    },
    {
        id: "primeiro-de-maio-beneficiente",
        name: "Primeiro de Maio — Beneficente",
        url: "https://www.brusqueaovivo.com/cameras/sc/brusque/primeiro-de-maio-beneficiente",
        embedUrl: "https://www.brusqueaovivo.com/embed/a13ae7eb-b25e-4fd4-817f-03d6fb407b1e",
    },
    {
        id: "morro-das-antenas",
        name: "Morro das Antenas",
        url: "https://www.brusqueaovivo.com/cameras/sc/brusque/morro-das-antenas",
        embedUrl: "https://www.brusqueaovivo.com/embed/a13ae885-0783-4c7d-8fff-c7e8aa685ef3",
    },
    {
        id: "ponte-estaiada",
        name: "Ponte Estaiada",
        url: "https://www.brusqueaovivo.com/cameras/sc/brusque/ponte-estaiada",
        embedUrl: "https://www.brusqueaovivo.com/embed/a13ae917-d68d-47b9-bf3f-b2c2c322c9eb",
    },
    {
        id: "ponte-bombeiros",
        name: "Ponte Bombeiros",
        url: "https://www.brusqueaovivo.com/cameras/sc/brusque/ponte-bombeiros",
        embedUrl: "https://www.brusqueaovivo.com/embed/a13ae997-0a30-42fd-9b73-a0e881c07b50",
    },
    {
        id: "beira-rio-takai",
        name: "Beira Rio — Takai",
        url: "https://www.brusqueaovivo.com/cameras/sc/brusque/beira-rio-takai",
        embedUrl: "https://www.brusqueaovivo.com/embed/a13aea2a-a34a-405a-a82c-73b3f162caed",
    },
    {
        id: "parque-das-esculturas",
        name: "Parque das Esculturas",
        url: "https://www.brusqueaovivo.com/cameras/sc/brusque/parque-das-esculturas",
        embedUrl: "https://www.brusqueaovivo.com/embed/a13aeaad-64be-415d-947c-ad1aca0e0bae",
    },
    {
        id: "beira-rio-santa-rita",
        name: "Beira Rio — sentido Santa Rita",
        url: "https://www.brusqueaovivo.com/cameras/sc/brusque/beira-rio-sentido-santa-rita",
        embedUrl: "https://www.brusqueaovivo.com/embed/a13aebe9-944d-478d-b955-d26ac74bda11",
    },
    {
        id: "beira-rio-centro",
        name: "Beira Rio — sentido Centro",
        url: "https://www.brusqueaovivo.com/cameras/sc/brusque/beira-rio-sentido-centro-1",
        embedUrl: "https://www.brusqueaovivo.com/embed/a13aec41-fa30-43a3-8cf6-5b3e4a147aea",
    },
    {
        id: "primeiro-de-maio",
        name: "Primeiro de Maio",
        url: "https://www.brusqueaovivo.com/cameras/sc/brusque/primeiro-de-maio",
        embedUrl: "https://www.brusqueaovivo.com/embed/a13aed11-b167-46d0-9c4e-6467d44e3458",
    },
    {
        id: "ponte-bilu",
        name: "Ponte Bilu",
        url: "https://www.brusqueaovivo.com/cameras/sc/brusque/ponte-bilu",
        embedUrl: "https://www.brusqueaovivo.com/embed/a13aedd0-b699-45f7-8be6-0dd464a4ab57",
    },
];

export default function RadarPage() {
    return (
        <div className="space-y-6 p-4 sm:p-6">
            <RadarHeader />

            <section
                aria-labelledby="radar-monitoramento-estadual-heading"
                className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm dark:border-slate-800 dark:bg-slate-900"
            >
                <div className="flex flex-wrap items-start justify-between gap-4 border-b border-slate-100 p-5 dark:border-slate-800">
                    <div>
                        <p className="text-xs font-semibold uppercase tracking-[0.14em] text-cyan-700 dark:text-cyan-300">
                            Fonte oficial estadual
                        </p>
                        <h2
                            id="radar-monitoramento-estadual-heading"
                            className="mt-1 text-lg font-bold text-slate-900 dark:text-white"
                        >
                            Monitoramento da Defesa Civil de Santa Catarina
                        </h2>
                        <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
                            Mapa oficial estadual incorporado diretamente do portal da Defesa Civil.
                        </p>
                    </div>
                    <a
                        href={stateMonitoringUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex shrink-0 items-center gap-1.5 rounded-lg border border-cyan-200 px-3 py-2 text-sm font-semibold text-cyan-800 hover:bg-cyan-50 dark:border-cyan-900 dark:text-cyan-300 dark:hover:bg-cyan-950/40"
                    >
                        Abrir mapa oficial <ExternalLink size={15} />
                    </a>
                </div>
                <iframe
                    title="Mapa de monitoramento da Defesa Civil de Santa Catarina"
                    src={stateMonitoringUrl}
                    loading="lazy"
                    referrerPolicy="strict-origin-when-cross-origin"
                    allowFullScreen
                    className="h-[560px] w-full bg-slate-100 sm:h-[680px] lg:h-[760px]"
                />
                <p className="border-t border-slate-100 px-5 py-3 text-xs leading-5 text-slate-500 dark:border-slate-800 dark:text-slate-400">
                    Dados, camadas e disponibilidade são mantidos pela Defesa Civil de Santa Catarina.
                    Se o mapa não carregar incorporado, abra-o pelo botão acima.
                </p>
            </section>

            <WindyRadarPanel />

            <section className="space-y-6" aria-labelledby="radar-monitoramento-heading">
                <div>
                    <p className="text-xs font-semibold uppercase tracking-[0.14em] text-cyan-700 dark:text-cyan-300">
                        Painel de monitoramento
                    </p>
                    <h2
                        id="radar-monitoramento-heading"
                        className="mt-1 text-xl font-bold text-slate-900 dark:text-white"
                    >
                        Câmeras e monitoramento do rio
                    </h2>
                    <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
                        Acompanhe as câmeras públicas e as informações disponíveis do Rio Itajaí-Mirim.
                    </p>
                </div>

                <div className="space-y-10">
                    <section
                        id="radar-cameras"
                        aria-labelledby="radar-cameras-heading"
                        className="scroll-mt-24 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm dark:border-slate-800 dark:bg-slate-900"
                    >
                        <div className="flex items-start justify-between gap-4 border-b border-slate-100 p-5 dark:border-slate-800">
                            <div className="flex items-center gap-3">
                                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-sky-50 text-sky-700 dark:bg-sky-400/10 dark:text-sky-300">
                                    <Camera size={20} />
                                </div>
                                <div>
                                    <h3 id="radar-cameras-heading" className="font-semibold text-slate-900 dark:text-white">
                                        Câmeras públicas de Brusque e região
                                    </h3>
                                    <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
                                        Brusque, Guabiruba e Botuverá
                                    </p>
                                </div>
                            </div>
                            <span className="rounded-full border border-sky-200 bg-sky-50 px-2.5 py-1 text-[11px] font-semibold text-sky-700 dark:border-sky-900 dark:bg-sky-950/50 dark:text-sky-300">
                                Portal público
                            </span>
                        </div>
                        <div className="p-5">
                            <div className="grid gap-4 2xl:grid-cols-2">
                                {cameraLinks.map((camera) => (
                                    <article
                                        key={camera.id}
                                        id={`camera-${camera.id}`}
                                        className="scroll-mt-24 overflow-hidden rounded-xl border border-slate-200 dark:border-slate-800"
                                    >
                                        <div className="flex items-center justify-between gap-3 bg-slate-50 px-3.5 py-3 dark:bg-slate-950">
                                            <span className="flex min-w-0 items-center gap-2 text-sm font-semibold text-slate-800 dark:text-slate-200">
                                                <MapPin size={15} className="shrink-0 text-sky-600 dark:text-sky-400" />
                                                <span className="truncate">{camera.name}</span>
                                            </span>
                                            <a
                                                href={camera.url}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                className="inline-flex shrink-0 items-center gap-1 text-xs font-semibold text-sky-700 hover:underline dark:text-sky-300"
                                                aria-label={`Abrir ${camera.name} no portal original`}
                                            >
                                                Portal <ExternalLink size={13} />
                                            </a>
                                        </div>
                                        <iframe
                                            title={`Transmissão da câmera ${camera.name}`}
                                            src={camera.embedUrl}
                                            loading="lazy"
                                            referrerPolicy="no-referrer"
                                            allow="autoplay; encrypted-media; picture-in-picture"
                                            allowFullScreen
                                            className="h-[280px] w-full bg-slate-950 sm:h-[320px]"
                                        />
                                    </article>
                                ))}
                            </div>
                            <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-slate-100 pt-4 dark:border-slate-800">
                                <p className="text-xs leading-5 text-slate-500 dark:text-slate-400">
                                    As transmissões são incorporadas do portal original;
                                    disponibilidade e gravação são controladas por ele.
                                </p>
                                <a
                                    href="https://www.brusqueaovivo.com/cameras"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="inline-flex shrink-0 items-center gap-1.5 text-xs font-semibold text-sky-700 hover:underline dark:text-sky-300"
                                >
                                    Todas as câmeras <ExternalLink size={13} />
                                </a>
                            </div>
                        </div>
                    </section>

                    <section
                        id="radar-rio"
                        aria-labelledby="radar-rio-heading"
                        className="scroll-mt-24 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm dark:border-slate-800 dark:bg-slate-900"
                    >
                        <div className="flex items-start justify-between gap-4 border-b border-slate-100 p-5 dark:border-slate-800">
                            <div className="flex items-center gap-3">
                                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-cyan-50 text-cyan-700 dark:bg-cyan-400/10 dark:text-cyan-300">
                                    <Waves size={20} />
                                </div>
                                <div>
                                    <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-cyan-700 dark:text-cyan-300">
                                        Monitoramento hidrológico
                                    </p>
                                    <h3 id="radar-rio-heading" className="mt-0.5 font-semibold text-slate-900 dark:text-white">
                                        Rio Itajaí-Mirim
                                    </h3>
                                    <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
                                        Nível da água, última leitura e cotas de atenção
                                    </p>
                                </div>
                            </div>
                            <span className="rounded-full border border-slate-200 bg-slate-50 px-2.5 py-1 text-[11px] font-semibold text-slate-600 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300">
                                Sem sensor
                            </span>
                        </div>
                        <div className="p-5">
                            <div className="grid gap-3 sm:grid-cols-2">
                                <div className="rounded-xl bg-slate-50 p-4 dark:bg-slate-950">
                                    <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
                                        Leitura atual
                                    </p>
                                    <p className="mt-2 text-2xl font-bold text-slate-400 dark:text-slate-500">
                                        — <span className="text-sm font-medium">m</span>
                                    </p>
                                    <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
                                        Sem dados de telemetria
                                    </p>
                                </div>
                                <div className="rounded-xl bg-slate-50 p-4 dark:bg-slate-950">
                                    <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
                                        Última atualização
                                    </p>
                                    <p className="mt-2 text-lg font-semibold text-slate-400 dark:text-slate-500">
                                        —
                                    </p>
                                    <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
                                        Aguardando fonte conectada
                                    </p>
                                </div>
                            </div>
                            <div className="mt-3 rounded-xl border border-cyan-100 bg-cyan-50/70 px-4 py-3 text-xs leading-5 text-cyan-900 dark:border-cyan-900/50 dark:bg-cyan-950/30 dark:text-cyan-200">
                                A câmera da Ponte Maluche permite observação visual, mas
                                não mede o nível da água. Para alertas confiáveis, ainda
                                é necessária uma estação com leitura e cotas oficiais.
                                <a
                                    href={`#camera-${riverCameraId}`}
                                    className="ml-1 inline-flex items-center gap-1 font-semibold underline underline-offset-2"
                                >
                                    Abrir câmera do rio <Camera size={12} />
                                </a>
                            </div>
                        </div>
                    </section>
                </div>
            </section>

            <CameraVisualPilot />
        </div>
    );
}
