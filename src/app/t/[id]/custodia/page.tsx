import type { Metadata } from 'next';
import { Suspense } from 'react';
import { Custodia } from '@/components/custodia/Custodia';

export const metadata: Metadata = { title: 'Pago en custodia · SafeTrade CDMX' };

export default function CustodiaPage() {
  return (
    <Suspense fallback={null}>
      <Custodia />
    </Suspense>
  );
}
