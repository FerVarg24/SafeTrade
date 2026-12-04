import type { Metadata } from 'next';
import { Suspense } from 'react';
import { Bitacora } from '@/components/historial/Bitacora';

export const metadata: Metadata = { title: 'Historial · SafeTrade CDMX' };

export default function Historial() {
  return (
    <Suspense fallback={null}>
      <Bitacora />
    </Suspense>
  );
}
