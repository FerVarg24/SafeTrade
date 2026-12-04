// Motor de puntos medios: punto medio entre las dos partes y los puntos seguros más cercanos a él.
import type { Coordenadas, PuntoSeguro } from './types';
import { PUNTOS_SEGUROS } from './seed';

export interface Sugerencia {
  punto: PuntoSeguro;
  distanciaMedioKm: number;
  distanciaAKm: number;
  distanciaBKm: number;
}

const RADIO_TIERRA_KM = 6371;
const rad = (g: number) => (g * Math.PI) / 180;
const redondear = (n: number, decimales: number) => Math.round(n * 10 ** decimales) / 10 ** decimales;

/** Distancia en línea recta (haversine). */
export function distanciaKm(a: Coordenadas, b: Coordenadas): number {
  const h =
    Math.sin(rad(b.lat - a.lat) / 2) ** 2 +
    Math.cos(rad(a.lat)) * Math.cos(rad(b.lat)) * Math.sin(rad(b.lng - a.lng) / 2) ** 2;
  return 2 * RADIO_TIERRA_KM * Math.asin(Math.sqrt(h));
}

/** A escala de una ciudad el promedio de coordenadas basta como punto medio. */
export function puntoMedio(a: Coordenadas, b: Coordenadas): Coordenadas {
  return { lat: redondear((a.lat + b.lat) / 2, 6), lng: redondear((a.lng + b.lng) / 2, 6) };
}

export function puntosSugeridos(
  a: Coordenadas,
  b: Coordenadas,
  n: number,
  puntos: PuntoSeguro[] = PUNTOS_SEGUROS,
): { medio: Coordenadas; puntos: Sugerencia[] } {
  const medio = puntoMedio(a, b);
  const sugerencias = puntos
    .map((punto) => ({
      punto,
      distanciaMedioKm: distanciaKm(medio, punto.coordenadas),
      distanciaAKm: distanciaKm(a, punto.coordenadas),
      distanciaBKm: distanciaKm(b, punto.coordenadas),
    }))
    .sort((x, y) => x.distanciaMedioKm - y.distanciaMedioKm)
    .slice(0, n);
  return { medio, puntos: sugerencias };
}
