import type { Metadata } from 'next';
import { Suspense } from 'react';
import { EntregaVista } from '@/components/entrega/EntregaVista';

export const metadata: Metadata = { title: 'Entrega · SafeTrade CDMX' };

export default function EntregaPage() {
  return (
    <Suspense>
      <EntregaVista />
    </Suspense>
  );
}
