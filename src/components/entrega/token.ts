// Token del QR de entrega: cambia cada 30 s y se deriva del ID del trato y del periodo (FNV-1a), sin servidor.

export const PERIODO_MS = 30_000;

function hash(texto: string): number {
  let h = 2166136261;
  for (let i = 0; i < texto.length; i++) {
    h ^= texto.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

const periodo = (ms: number) => Math.floor(ms / PERIODO_MS);

/** 6 caracteres [0-9A-Z] que cambian al empezar cada periodo de 30 s. */
export function tokenEntrega(tratoId: string, ms: number): string {
  return hash(`${tratoId}:${periodo(ms)}`).toString(36).toUpperCase().padStart(6, '0').slice(-6);
}

/** PIN de 6 dígitos del mismo periodo, para confirmar sin señal. */
export function pinEntrega(tratoId: string, ms: number): string {
  return String(hash(`pin:${tratoId}:${periodo(ms)}`) % 1_000_000).padStart(6, '0');
}

/** Segundos que le quedan al token actual: de 30 a 1. */
export function segundosRestantes(ms: number): number {
  return Math.ceil((PERIODO_MS - (ms % PERIODO_MS)) / 1000);
}
