import { CloudRain, ExternalLink } from "lucide-react";

const windyParameters = new URLSearchParams({
    lat: "-27.097",
    lon: "-48.917",
    detailLat: "-27.097",
    detailLon: "-48.917",
    width: "900",
    height: "520",
    zoom: "9",
    level: "surface",
    overlay: "radar",
    product: "radar",
    menu: "",
    message: "true",
    marker: "",
    calendar: "now",
    pressure: "",
    type: "map",
    location: "coordinates",
    detail: "",
    metricWind: "default",
    metricTemp: "default",
    radarRange: "-1",
});

const windyUrl = `https://embed.windy.com/embed2.html?${windyParameters.toString()}`;

export function WindyRadarPanel() {
    return (
        <section
            aria-labelledby="windy-radar-heading"
            className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm dark:border-slate-800 dark:bg-slate-900"
        >
            <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-100 px-5 py-4 dark:border-slate-800 sm:px-6">
                <div className="flex items-center gap-3">
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-sky-50 text-sky-700 dark:bg-sky-400/10 dark:text-sky-300">
                        <CloudRain size={20} />
                    </div>
                    <div>
                        <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-sky-700 dark:text-sky-300">
                            Windy · fonte externa
                        </p>
                        <h2
                            id="windy-radar-heading"
                            className="mt-0.5 font-semibold text-slate-900 dark:text-white"
                        >
                            Radar meteorológico de Brusque
                        </h2>
                    </div>
                </div>
                <a
                    href="https://www.windy.com/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 px-3 py-2 text-xs font-semibold text-slate-700 transition hover:bg-slate-50 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800"
                >
                    Abrir Windy <ExternalLink size={13} />
                </a>
            </div>

            <div className="relative h-[420px] bg-slate-950 sm:h-[560px]">
                <iframe
                    title="Radar meteorológico Windy centrado em Brusque"
                    src={windyUrl}
                    loading="lazy"
                    referrerPolicy="strict-origin-when-cross-origin"
                    allow="fullscreen"
                    allowFullScreen
                    className="h-full w-full border-0"
                />
            </div>

            <p className="border-t border-slate-100 px-5 py-3 text-xs leading-5 text-slate-500 dark:border-slate-800 dark:text-slate-400 sm:px-6">
                Radar de precipitação fornecido pelo Windy. É uma camada meteorológica
                complementar: não mede o nível do rio e não substitui alertas oficiais.
            </p>
        </section>
    );
}
