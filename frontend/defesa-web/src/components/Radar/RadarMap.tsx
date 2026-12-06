import { useState } from "react";
import { CircleMarker, MapContainer, TileLayer, Tooltip, ZoomControl } from "react-leaflet";
import "leaflet/dist/leaflet.css";
import type { RadarEvent } from "../../types/radar";

const BRUSQUE_CENTER: [number, number] = [-27.097, -48.917];

const eventColors: Record<RadarEvent["tipo"], string> = {
    Alerta: "#e11d48",
    Ocorrência: "#f97316",
    Risco: "#f59e0b",
    Monitoramento: "#0891b2",
    Outro: "#64748b",
};

interface RadarMapProps {
    events: RadarEvent[];
    loading?: boolean;
    selectedEventId?: number | null;
    onSelectEvent?: (event: RadarEvent) => void;
}

export default function RadarMap({
    events,
    loading = false,
    selectedEventId,
    onSelectEvent,
}: RadarMapProps) {
    const [eventLayerEnabled, setEventLayerEnabled] = useState(true);

    return (
        <div className="relative h-[520px] overflow-hidden rounded-3xl border border-slate-200 bg-slate-100 shadow-sm dark:border-slate-800 dark:bg-slate-900">
            <MapContainer
                center={BRUSQUE_CENTER}
                zoom={14}
                scrollWheelZoom={false}
                zoomControl={false}
                className="absolute inset-0 h-full w-full"
            >
                <TileLayer
                    attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
                    url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                    maxZoom={19}
                />
                <ZoomControl position="bottomright" />
                {eventLayerEnabled &&
                    events.map((event) => {
                        const selected = selectedEventId === event.id;
                        const color = eventColors[event.tipo];

                        return (
                            <CircleMarker
                                key={event.id}
                                center={[event.localizacao.latitude, event.localizacao.longitude]}
                                radius={selected ? 11 : 8}
                                pathOptions={{
                                    color: "#ffffff",
                                    weight: selected ? 4 : 2,
                                    fillColor: color,
                                    fillOpacity: 0.95,
                                }}
                                eventHandlers={{
                                    click: () => onSelectEvent?.(event),
                                }}
                            >
                                <Tooltip direction="top" offset={[0, -8]}>
                                    <span className="font-semibold">{event.titulo}</span>
                                    <br />
                                    {event.localizacao.endereco || event.localizacao.municipio}
                                </Tooltip>
                            </CircleMarker>
                        );
                    })}
            </MapContainer>

            <div className="pointer-events-none absolute left-4 top-4 z-[1000] rounded-2xl border border-white/70 bg-white/95 px-4 py-3 shadow-lg backdrop-blur dark:border-slate-700 dark:bg-slate-900/95">
                <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-cyan-700 dark:text-cyan-300">
                    Área de monitoramento
                </p>
                <p className="mt-0.5 text-sm font-bold text-slate-900 dark:text-white">
                    Brusque, Santa Catarina
                </p>
                <span className="mt-1 inline-flex rounded-full bg-amber-100 px-2 py-0.5 text-[10px] font-semibold text-amber-800 dark:bg-amber-950/60 dark:text-amber-300">
                    Eventos em demonstração
                </span>
            </div>

            <div className="absolute right-4 top-4 z-[1000] flex max-w-[calc(100%_-_2rem)] flex-wrap justify-end gap-2">
                <button
                    type="button"
                    aria-pressed={eventLayerEnabled}
                    onClick={() => setEventLayerEnabled((enabled) => !enabled)}
                    className={`rounded-xl border px-3 py-2 text-xs font-semibold shadow-lg backdrop-blur transition ${
                        eventLayerEnabled
                            ? "border-slate-900 bg-slate-950/90 text-white"
                            : "border-white/70 bg-white/95 text-slate-700 dark:border-slate-700 dark:bg-slate-900/95 dark:text-slate-300"
                    }`}
                >
                    Eventos · {events.length}
                </button>
                <a
                    href="#radar-cameras"
                    title="Ir para os links das câmeras públicas."
                    className="rounded-xl border border-white/70 bg-white/95 px-3 py-2 text-xs font-semibold text-sky-700 shadow-lg backdrop-blur transition hover:bg-sky-50 dark:border-slate-700 dark:bg-slate-900/95 dark:text-sky-300 dark:hover:bg-slate-800"
                >
                    Câmeras · 6
                </a>
                <button
                    type="button"
                    disabled
                    title="Camada do rio estará disponível após conectar uma fonte de telemetria."
                    className="cursor-not-allowed rounded-xl border border-white/70 bg-white/90 px-3 py-2 text-xs font-semibold text-slate-400 shadow-lg backdrop-blur dark:border-slate-700 dark:bg-slate-900/90"
                >
                    Rio · pendente
                </button>
            </div>

            {loading && (
                <div className="absolute inset-0 z-[1100] flex items-center justify-center bg-white/60 backdrop-blur-sm dark:bg-slate-900/60">
                    <div className="flex items-center gap-3 rounded-xl bg-white px-4 py-3 text-sm font-medium text-slate-700 shadow-lg dark:bg-slate-800 dark:text-slate-200">
                        <span className="h-4 w-4 animate-spin rounded-full border-2 border-slate-300 border-t-cyan-600" />
                        Carregando eventos...
                    </div>
                </div>
            )}

            {!loading && eventLayerEnabled && events.length === 0 && (
                <div className="pointer-events-none absolute inset-0 z-[500] flex items-center justify-center">
                    <div className="rounded-2xl bg-white/90 px-5 py-4 text-center shadow-lg backdrop-blur dark:bg-slate-900/90">
                        <h3 className="text-sm font-semibold text-slate-800 dark:text-slate-100">
                            Nenhum evento disponível
                        </h3>
                        <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
                            Eventos aparecerão no mapa quando houver dados.
                        </p>
                    </div>
                </div>
            )}

            <div className="pointer-events-none absolute bottom-4 left-4 z-[1000] rounded-xl border border-white/70 bg-white/95 px-3 py-2 text-[11px] text-slate-600 shadow-lg backdrop-blur dark:border-slate-700 dark:bg-slate-900/95 dark:text-slate-300">
                Mapa base: OpenStreetMap
            </div>
        </div>
    );
}
