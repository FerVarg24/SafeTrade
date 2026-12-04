import { test } from 'node:test';
import assert from 'node:assert/strict';
import { calcularComprobante, formatoMXN, nuevoId } from './fees';
import { crearTrato } from './machine';

const AHORA = '2026-12-03T18:00:00.000Z';

test('fee_is_7_4_percent_and_zero_with_plus', () => {
  const trato = crearTrato(
    { id: 'ST-00001', vendedorId: 'gael', compradorId: 'daniela', concepto: 'Sudadera', monto: 1200 },
    AHORA,
  );

  const conComision = calcularComprobante(trato, 'comision', AHORA);
  assert.deepEqual(conComision, {
    tratoId: 'ST-00001',
    precio: 1200,
    comision: 88.8,
    neto: 1111.2,
    fecha: AHORA,
  });

  const plus = calcularComprobante(trato, 'plus', AHORA);
  assert.equal(plus.comision, 0);
  assert.equal(plus.neto, 1200);

  const centavos = calcularComprobante({ ...trato, monto: 999.99 }, 'comision', AHORA);
  assert.equal(centavos.comision, 74);
  assert.equal(centavos.neto, 925.99);

  assert.equal(formatoMXN(1200), '$1,200.00 MXN');
  assert.equal(formatoMXN(88.8), '$88.80 MXN');
  assert.match(nuevoId(), /^ST-\d{5}$/);
  assert.equal(nuevoId(() => 0), 'ST-00000');
});
