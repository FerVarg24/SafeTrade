import type { Metadata } from 'next';
import { Suspense } from 'react';
import { ComprobanteVista } from '@/components/comprobante/ComprobanteVista';

export const metadata: Metadata = { title: 'Comprobante · SafeTrade CDMX' };

export default function ComprobantePage() {
  return (
    <Suspense>
      <ComprobanteVista />
    </Suspense>
  );
}
