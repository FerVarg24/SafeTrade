import type { Metadata } from 'next';
import { Suspense } from 'react';
import { SalaMatch } from '@/components/match/SalaMatch';

export const metadata: Metadata = { title: 'Sala de Match · SafeTrade CDMX' };

export default function Match() {
  return (
    <Suspense fallback={null}>
      <SalaMatch />
    </Suspense>
  );
}
