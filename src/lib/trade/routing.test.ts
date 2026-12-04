import { test } from 'node:test';
import assert from 'node:assert/strict';
import { distanciaKm, puntosSugeridos } from './routing';
import { PUNTOS_SEGUROS } from './seed';
import type { PuntoSeguro } from './types';

function punto(id: string, lat: number, lng: number): PuntoSeguro {
  return { id, nombre: id, tipo: 'plaza', coordenadas: { lat, lng }, direccion: '', horario: '' };
}

test('suggested_points_are_ordered_by_distance_to_the_midpoint', () => {
  const a = { lat: 19.0, lng: -99.0 };
  const b = { lat: 19.2, lng: -99.2 };
  const puntos = [punto('lejos', 19.5, -99.5), punto('centro', 19.1, -99.1), punto('cerca', 19.12, -99.1)];

  const r = puntosSugeridos(a, b, 2, puntos);
  assert.deepEqual(r.medio, { lat: 19.1, lng: -99.1 });
  assert.deepEqual(
    r.puntos.map((p) => p.punto.id),
    ['centro', 'cerca'],
  );
  assert.equal(r.puntos[0].distanciaMedioKm, 0);
  assert.ok(Math.abs(r.puntos[0].distanciaAKm - distanciaKm(a, { lat: 19.1, lng: -99.1 })) < 1e-9);
  assert.ok(r.puntos[0].distanciaAKm > 15 && r.puntos[0].distanciaAKm < 16, 'haversine en km');

  assert.equal(PUNTOS_SEGUROS.length, 12);
});
