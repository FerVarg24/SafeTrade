// Máquina de estados del trato: funciones puras que devuelven un trato nuevo.
// borrador → verificado → match → punto → custodia → liberado | devuelto
import type { EstadoTrato, Rol, Trato } from './types';

type NuevoTrato = Pick<Trato, 'id' | 'vendedorId' | 'compradorId' | 'concepto' | 'monto'>;

const ahoraISO = () => new Date().toISOString();

function exigir(t: Trato, estado: EstadoTrato, mensaje: string): void {
  if (t.estado !== estado) throw new Error(`${mensaje} (estado actual: ${t.estado}).`);
}

function avanzar(t: Trato, estado: EstadoTrato, ahora: string, cambios: Partial<Trato> = {}): Trato {
  return { ...t, ...cambios, estado, fechas: { ...t.fechas, [estado]: ahora } };
}

export function crearTrato(datos: NuevoTrato, ahora = ahoraISO()): Trato {
  return {
    ...datos,
    estado: 'borrador',
    confirmaciones: { vendedor: false, comprador: false },
    fechas: { borrador: ahora },
  };
}

export function verificar(t: Trato, ahora = ahoraISO()): Trato {
  exigir(t, 'borrador', 'Solo se puede verificar la identidad de un trato en borrador');
  return avanzar(t, 'verificado', ahora);
}

export function confirmarMatch(t: Trato, rol: Rol, ahora = ahoraISO()): Trato {
  exigir(t, 'verificado', 'Ambas identidades deben estar verificadas antes de confirmar el match');
  const confirmaciones = { ...t.confirmaciones, [rol]: true };
  if (confirmaciones.vendedor && confirmaciones.comprador) return avanzar(t, 'match', ahora, { confirmaciones });
  return { ...t, confirmaciones };
}

export function confirmarPunto(t: Trato, puntoId: string, horario: string, ahora = ahoraISO()): Trato {
  exigir(t, 'match', 'El punto de encuentro se confirma después del match');
  return avanzar(t, 'punto', ahora, { puntoId, horario });
}

export function pagar(t: Trato, ahora = ahoraISO()): Trato {
  exigir(t, 'punto', 'No se puede pagar antes de confirmar un punto seguro');
  return avanzar(t, 'custodia', ahora);
}

export function liberar(t: Trato, ahora = ahoraISO()): Trato {
  exigir(t, 'custodia', 'Solo se liberan fondos que están en custodia');
  return avanzar(t, 'liberado', ahora);
}

export function rechazar(t: Trato, motivo: string, ahora = ahoraISO()): Trato {
  exigir(t, 'custodia', 'Solo se puede rechazar un trato con fondos en custodia');
  return avanzar(t, 'devuelto', ahora, { motivoRechazo: motivo });
}
