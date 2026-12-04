import type { Metadata } from 'next';
import { Suspense } from 'react';
import { EntradaTrato } from '@/components/vender/EntradaTrato';

export const metadata: Metadata = { title: 'Trato seguro · SafeTrade CDMX' };

export default function TratoPage() {
  return (
    <Suspense>
      <EntradaTrato />
    </Suspense>
  );
}
