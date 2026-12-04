'use client';
// Único archivo del contrato que toca el navegador: estado de la demo en localStorage,
// sincronizado entre pestañas con el evento `storage`.
import { useSyncExternalStore } from 'react';
import { PUNTOS_SEGUROS, TRATO_DEMO, USUARIOS } from './seed';
import type { Rol, Trato, Usuario } from './types';

export const CLAVE = 'safetrade:v1';
const CLAVE_ACTOR = 'safetrade:como';

export interface EstadoDemo {
  usuarios: Record<string, Usuario>;
  tratos: Record<string, Trato>;
}

function semilla(): EstadoDemo {
  return {
    usuarios: Object.fromEntries(USUARIOS.map((u) => [u.id, u])),
    tratos: { [TRATO_DEMO.id]: TRATO_DEMO },
  };
}

const SERVIDOR = semilla();
const oyentes = new Set<() => void>();
// getSnapshot debe devolver la misma referencia mientras el texto guardado no cambie.
let cache: { crudo: string | null; estado: EstadoDemo } = { crudo: null, estado: SERVIDOR };

// También es el getSnapshot de React: nunca escribe.
function leer(): EstadoDemo {
  let crudo: string | null;
  try {
    crudo = localStorage.getItem(CLAVE);
  } catch {
    return cache.estado;
  }
  if (crudo === null || crudo === cache.crudo) return cache.estado;
  try {
    cache = { crudo, estado: JSON.parse(crudo) as EstadoDemo };
  } catch {
    // JSON dañado: se conserva el último estado bueno.
  }
  return cache.estado;
}

function escribir(estado: EstadoDemo): void {
  const crudo = JSON.stringify(estado);
  cache = { crudo, estado };
  try {
    localStorage.setItem(CLAVE, crudo);
  } catch {
    // Sin almacenamiento (modo privado): la demo sigue en memoria en esta pestaña.
  }
  // `storage` solo llega a las otras pestañas; esta se avisa a sí misma.
  oyentes.forEach((f) => f());
}

function suscribir(f: () => void): () => void {
  // La siembra va aquí (cliente, después de montar) y no en leer().
  try {
    if (localStorage.getItem(CLAVE) === null) escribir(semilla());
  } catch {
    // Sin almacenamiento: queda la semilla en memoria.
  }
  oyentes.add(f);
  const alCambiar = (e: StorageEvent) => {
    if (e.key === CLAVE || e.key === null) f();
  };
  window.addEventListener('storage', alCambiar);
  return () => {
    oyentes.delete(f);
    window.removeEventListener('storage', alCambiar);
  };
}

function useEstado(): EstadoDemo {
  return useSyncExternalStore(suscribir, leer, () => SERVIDOR);
}

export function useTrato(id: string): Trato | undefined {
  return useEstado().tratos[id];
}

export function useTratos(): Trato[] {
  const tratos = useEstado().tratos;
  return Object.values(tratos);
}

export function useUsuario(id: string): Usuario | undefined {
  return useEstado().usuarios[id];
}

export function guardarTrato(trato: Trato): void {
  const estado = leer();
  escribir({ ...estado, tratos: { ...estado.tratos, [trato.id]: trato } });
}

/** Aplica una transición de `machine.ts` al trato guardado; propaga el error si no es válida. */
export function actualizarTrato(id: string, transicion: (t: Trato) => Trato): Trato {
  const actual = leer().tratos[id];
  if (!actual) throw new Error(`No existe el trato ${id}.`);
  const nuevo = transicion(actual);
  guardarTrato(nuevo);
  return nuevo;
}

export function actualizarUsuario(id: string, cambios: Partial<Usuario>): void {
  const estado = leer();
  const usuario = estado.usuarios[id];
  if (!usuario) throw new Error(`No existe el usuario ${id}.`);
  escribir({ ...estado, usuarios: { ...estado.usuarios, [id]: { ...usuario, ...cambios } } });
}

export function reiniciarDemo(): void {
  escribir(semilla());
}

export function puntoPorId(id: string | undefined) {
  return PUNTOS_SEGUROS.find((p) => p.id === id);
}

const esRol = (v: string | null): v is Rol => v === 'vendedor' || v === 'comprador';

/** `?como=` manda; si no viene, el rol que esta pestaña recordó. Solo lee: no escribe nada. */
function leerActor(): Rol | null {
  try {
    const pedido = new URLSearchParams(window.location.search).get('como');
    if (esRol(pedido)) return pedido;
    const guardado = sessionStorage.getItem(CLAVE_ACTOR);
    return esRol(guardado) ? guardado : null;
  } catch {
    return null;
  }
}

/** Al montar, recuerda en sessionStorage el `?como=` de la URL para las páginas siguientes de esta pestaña. */
function recordarActor(): () => void {
  try {
    const pedido = new URLSearchParams(window.location.search).get('como');
    if (esRol(pedido)) sessionStorage.setItem(CLAVE_ACTOR, pedido);
  } catch {
    // Sin sessionStorage (modo privado estricto): el rol se toma solo de la URL.
  }
  return () => {};
}

/** Rol con el que actúa esta pestaña: `?como=vendedor|comprador`, recordado en sessionStorage. */
export function useActor(): Rol | null {
  return useSyncExternalStore(recordarActor, leerActor, () => null);
}
