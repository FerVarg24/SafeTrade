// Comisión y formato de dinero. Se calcula en centavos enteros para no arrastrar errores de punto flotante.
import type { Comprobante, Plan, Trato } from './types';

const COMISION_MILESIMAS = 74; // 7.4 %

const aCentavos = (pesos: number) => Math.round(pesos * 100);

export function calcularComprobante(t: Trato, plan: Plan, ahora = new Date().toISOString()): Comprobante {
  const precio = aCentavos(t.monto);
  const comision = plan === 'plus' ? 0 : Math.round((precio * COMISION_MILESIMAS) / 1000);
  return { tratoId: t.id, precio: precio / 100, comision: comision / 100, neto: (precio - comision) / 100, fecha: ahora };
}

export function formatoMXN(monto: number): string {
  const texto = Math.abs(monto).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  return `${monto < 0 ? '-' : ''}$${texto} MXN`;
}

export function nuevoId(azar: () => number = Math.random): string {
  return `ST-${String(Math.floor(azar() * 100000)).padStart(5, '0')}`;
}
