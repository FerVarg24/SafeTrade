'use client';

import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import { MapContainer, Marker, Polyline, TileLayer, Tooltip } from 'react-leaflet';
import type { Coordenadas, PuntoSeguro } from '@/lib/trade/types';

type Persona = { nombre: string; ubicacion: Coordenadas };

const pin = (clase: string, size: number) =>
  L.divIcon({ className: '', html: `<span class="${clase}"></span>`, iconSize: [size, size], iconAnchor: [size / 2, size / 2] });

const PERSONA = pin('block size-4 rounded-full border-2 border-brand-line bg-brand', 16);
const CANDIDATO = pin('block size-3 rounded-full border-2 border-accent bg-surface', 12);
const ELEGIDO = pin('block size-6 rounded-full border-4 border-accent bg-bg', 24);

const ll = (c: Coordenadas): [number, number] => [c.lat, c.lng];

/** Mapa real (Leaflet + OpenStreetMap). La ruta y el punto elegido son el único turquesa de la pantalla. */
export default function MapaSeguro({
  a,
  b,
  candidatos,
  elegidoId,
}: {
  a: Persona;
  b: Persona;
  candidatos: PuntoSeguro[];
  elegidoId: string;
}) {
  const elegido = candidatos.find((p) => p.id === elegidoId) ?? candidatos[0];
  const bounds = L.latLngBounds([ll(a.ubicacion), ll(b.ubicacion), ...candidatos.map((p) => ll(p.coordenadas))]);
  return (
    <MapContainer bounds={bounds} boundsOptions={{ padding: [48, 48] }} scrollWheelZoom={false} className="size-full">
      <TileLayer
        className="st-tiles"
        attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
      />
      <Polyline
        positions={[ll(a.ubicacion), ll(elegido.coordenadas), ll(b.ubicacion)]}
        pathOptions={{ color: 'var(--accent)', weight: 4, lineCap: 'round' }}
      />
      {[a, b].map((p) => (
        <Marker key={p.nombre} position={ll(p.ubicacion)} icon={PERSONA}>
          <Tooltip permanent direction="top" offset={[0, -10]}>
            {p.nombre}
          </Tooltip>
        </Marker>
      ))}
      {candidatos.map((p) => (
        <Marker key={p.id} position={ll(p.coordenadas)} icon={p.id === elegido.id ? ELEGIDO : CANDIDATO} />
      ))}
    </MapContainer>
  );
}
