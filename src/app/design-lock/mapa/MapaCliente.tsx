'use client';

import dynamic from 'next/dynamic';

// Leaflet necesita window: se carga solo en el navegador.
export const MapaCliente = dynamic(() => import('./MapaSeguro'), {
  ssr: false,
  loading: () => <div className="size-full bg-surface" aria-hidden="true" />,
});
