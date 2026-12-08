import { CircleMarker, MapContainer, TileLayer, Tooltip, useMapEvents, ZoomControl } from "react-leaflet";
import "leaflet/dist/leaflet.css";
import type { Abrigo } from "../../types/abrigo";

const BRUSQUE_CENTER: [number, number] = [-27.097, -48.917];

type LocatedShelter = Abrigo & { latitude: number; longitude: number };

function hasCoordinates(shelter: Abrigo): shelter is LocatedShelter {
  return shelter.latitude !== null && shelter.longitude !== null;
}

interface AbrigoMapProps {
  abrigos: Abrigo[];
  selectedPosition?: [number, number] | null;
  onPositionSelect?: (position: [number, number]) => void;
  heightClassName?: string;
}

function MapClickHandler({
  onPositionSelect,
}: {
  onPositionSelect?: AbrigoMapProps["onPositionSelect"];
}) {
  useMapEvents({
    click(event) {
      onPositionSelect?.([event.latlng.lat, event.latlng.lng]);
    },
  });
  return null;
}

export function AbrigoMap({
  abrigos,
  selectedPosition = null,
  onPositionSelect,
  heightClassName = "h-[380px]",
}: AbrigoMapProps) {
  const locatedShelters = abrigos.filter(hasCoordinates);

  return (
    <div
      className={`${heightClassName} overflow-hidden rounded-2xl border border-slate-200 bg-slate-100 dark:border-slate-700 dark:bg-slate-950`}
    >
      <MapContainer
        center={BRUSQUE_CENTER}
        zoom={13}
        scrollWheelZoom={false}
        zoomControl={false}
        className={`h-full w-full ${onPositionSelect ? "cursor-crosshair" : ""}`}
      >
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          maxZoom={19}
        />
        <ZoomControl position="bottomright" />
        <MapClickHandler onPositionSelect={onPositionSelect} />

        {locatedShelters.map((shelter) => (
          <CircleMarker
            key={shelter.id}
            center={[shelter.latitude, shelter.longitude]}
            radius={8}
            pathOptions={{
              color: "#ffffff",
              weight: 3,
              fillColor: shelter.disponivel ? "#0891b2" : "#64748b",
              fillOpacity: 0.95,
            }}
          >
            <Tooltip direction="top" offset={[0, -8]}>
              <span className="font-semibold">{shelter.nome}</span>
              <br />
              {shelter.capacidade.toLocaleString("pt-BR")} pessoas ·{" "}
              {shelter.disponivel ? "Disponível" : "Indisponível"}
            </Tooltip>
          </CircleMarker>
        ))}

        {selectedPosition && (
          <CircleMarker
            center={selectedPosition}
            radius={10}
            pathOptions={{
              color: "#ffffff",
              weight: 3,
              fillColor: "#f97316",
              fillOpacity: 0.95,
            }}
          >
            <Tooltip direction="top" offset={[0, -8]} permanent>
              Novo abrigo
            </Tooltip>
          </CircleMarker>
        )}

        {locatedShelters.length === 0 && !selectedPosition && (
          <CircleMarker
            center={BRUSQUE_CENTER}
            radius={8}
            pathOptions={{
              color: "#ffffff",
              weight: 3,
              fillColor: "#f97316",
              fillOpacity: 0.95,
            }}
          >
            <Tooltip>Centro de Brusque · referência</Tooltip>
          </CircleMarker>
        )}
      </MapContainer>
    </div>
  );
}
