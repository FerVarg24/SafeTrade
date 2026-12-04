import { useSyncExternalStore } from 'react';

const sinCambios = () => () => {};

/** true solo en el navegador ya hidratado; false en el servidor y en la hidratación. */
export function useEnCliente(): boolean {
  return useSyncExternalStore(sinCambios, () => true, () => false);
}

/** Origen de la página (`https://…`), vacío en el servidor. */
export function useOrigen(): string {
  return useSyncExternalStore(sinCambios, () => window.location.origin, () => '');
}
