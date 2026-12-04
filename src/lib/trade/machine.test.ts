import { test } from 'node:test';
import assert from 'node:assert/strict';
import {
  confirmarMatch,
  confirmarPunto,
  crearTrato,
  liberar,
  pagar,
  rechazar,
  verificar,
} from './machine';
import type { Trato } from './types';

const AHORA = '2026-12-03T18:00:00.000Z';

function base(): Trato {
  return crearTrato(
    { id: 'ST-00001', vendedorId: 'gael', compradorId: 'daniela', concepto: 'Sudadera', monto: 1200 },
    AHORA,
  );
}

function enPunto(): Trato {
  const t = confirmarMatch(confirmarMatch(verificar(base(), AHORA), 'vendedor', AHORA), 'comprador', AHORA);
  return confirmarPunto(t, 'metro-periferico-oriente', '2026-12-04T17:00', AHORA);
}

test('match_completes_only_when_both_roles_confirm', () => {
  const verificado = verificar(base(), AHORA);
  assert.equal(verificado.estado, 'verificado');

  const uno = confirmarMatch(verificado, 'vendedor', AHORA);
  assert.equal(uno.estado, 'verificado');
  assert.equal(uno.confirmaciones.vendedor, true);
  assert.equal(verificado.confirmaciones.vendedor, false, 'no muta la entrada');

  const repetido = confirmarMatch(uno, 'vendedor', AHORA);
  assert.equal(repetido.estado, 'verificado');

  const ambos = confirmarMatch(uno, 'comprador', AHORA);
  assert.equal(ambos.estado, 'match');
  assert.equal(ambos.fechas.match, AHORA);

  assert.throws(() => confirmarMatch(base(), 'vendedor', AHORA), /identidad|verific/i);
});

test('payment_is_refused_before_a_safe_point_is_confirmed', () => {
  const verificado = verificar(base(), AHORA);
  assert.throws(() => pagar(verificado, AHORA), /punto/i);

  const match = confirmarMatch(confirmarMatch(verificado, 'vendedor', AHORA), 'comprador', AHORA);
  assert.throws(() => pagar(match, AHORA), /punto/i);

  const punto = enPunto();
  assert.equal(punto.estado, 'punto');
  assert.equal(punto.puntoId, 'metro-periferico-oriente');
  assert.equal(punto.horario, '2026-12-04T17:00');

  const custodia = pagar(punto, AHORA);
  assert.equal(custodia.estado, 'custodia');
  assert.equal(custodia.fechas.custodia, AHORA);
});

test('release_and_refund_only_from_custody', () => {
  const punto = enPunto();
  assert.throws(() => liberar(punto, AHORA), /custodia/i);
  assert.throws(() => rechazar(punto, 'No coincide', AHORA), /custodia/i);

  const custodia = pagar(punto, AHORA);
  const liberado = liberar(custodia, AHORA);
  assert.equal(liberado.estado, 'liberado');
  assert.throws(() => rechazar(liberado, 'Tarde', AHORA), /custodia/i);
  assert.throws(() => liberar(liberado, AHORA), /custodia/i);

  const devuelto = rechazar(custodia, 'Defecto no informado', AHORA);
  assert.equal(devuelto.estado, 'devuelto');
  assert.equal(devuelto.motivoRechazo, 'Defecto no informado');
  assert.equal(custodia.estado, 'custodia', 'no muta la entrada');
});
