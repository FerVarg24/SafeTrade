'use client';

import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import { useMemo } from 'react';
import { MapContainer, Marker, Polyline, TileLayer, Tooltip } from 'react-leaflet';
import type { Sugerencia } from '@/lib/trade/routing';
import type { Coordenadas } from '@/lib/trade/types';
import { km, TIPO_PUNTO } from './tipos';

export type Persona = { nombre: string; ubicacion: Coordenadas };

const pin = (clase: string, size: number) =>
  L.divIcon({ className: '', html: `<span class="${clase}"></span>`, iconSize: [size, size], iconAnchor: [size / 2, size / 2] });

const PERSONA = pin('block size-4 rounded-full border-2 border-brand-line bg-brand', 16);
const CANDIDATO = pin('block size-3 rounded-full border-2 border-accent bg-surface', 12);
const ELEGIDO = pin('block size-6 rounded-full border-4 border-accent bg-bg', 24);

const ll = (c: Coordenadas): [number, number] => [c.lat, c.lng];

/** Mapa real (Leaflet + OpenStreetMap), copiado de /design-lock/mapa. La ruta y el punto elegido son el único turquesa. */
export default function MapaPuntos({
  a,
  b,
  sugerencias,
  elegidoId,
  ruta,
  onElegir,
  onTeselasFallaron,
}: {
  a: Persona;
  b: Persona;
  sugerencias: Sugerencia[];
  elegidoId: string;
  ruta: boolean;
  onElegir: (id: string) => void;
  onTeselasFallaron: () => void;
}) {
  const elegido = sugerencias.find((s) => s.punto.id === elegidoId) ?? sugerencias[0];
  // El encuadre se calcula una vez: cambiar de punto no mueve la cámara.
  const bounds = useMemo(
    () => L.latLngBounds([ll(a.ubicacion), ll(b.ubicacion), ...sugerencias.map((s) => ll(s.punto.coordenadas))]),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [],
  );
  return (
    <MapContainer bounds={bounds} boundsOptions={{ padding: [48, 48] }} scrollWheelZoom={false} className="size-full">
      <TileLayer
        className="st-tiles"
        attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        eventHandlers={{ tileerror: onTeselasFallaron }}
      />
      {ruta && elegido ? (
        <Polyline
          positions={[ll(a.ubicacion), ll(elegido.punto.coordenadas), ll(b.ubicacion)]}
          pathOptions={{ color: 'var(--accent)', weight: 4, lineCap: 'round' }}
        />
      ) : null}
      {[a, b].map((p) => (
        <Marker key={p.nombre} position={ll(p.ubicacion)} icon={PERSONA}>
          <Tooltip permanent direction="top" offset={[0, -10]}>
            {p.nombre}
          </Tooltip>
        </Marker>
      ))}
      {sugerencias.map((s) => (
        <Marker
          key={s.punto.id}
          position={ll(s.punto.coordenadas)}
          icon={s.punto.id === elegido?.punto.id ? ELEGIDO : CANDIDATO}
          eventHandlers={{ click: () => onElegir(s.punto.id) }}
        >
          <Tooltip direction="top" offset={[0, -8]}>
            <strong>{s.punto.nombre}</strong>
            <br />
            {TIPO_PUNTO[s.punto.tipo].texto} · {s.punto.direccion}
            <br />
            {a.nombre} {km(s.distanciaAKm)} · {b.nombre} {km(s.distanciaBKm)}
          </Tooltip>
        </Marker>
      ))}
    </MapContainer>
  );
}
