import type { Metadata } from 'next';
import { Suspense } from 'react';
import { PuntoSeguroVista } from '@/components/mapa/PuntoSeguroVista';

export const metadata: Metadata = { title: 'Punto seguro · SafeTrade CDMX' };

export default function PuntoPage() {
  return (
    <Suspense>
      <PuntoSeguroVista />
    </Suspense>
  );
}
