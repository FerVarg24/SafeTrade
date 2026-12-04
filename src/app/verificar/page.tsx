import type { Metadata } from 'next';
import { Suspense } from 'react';
import { VerificarPantalla } from '@/components/verificar/VerificarFlujo';

export const metadata: Metadata = { title: 'Valida tu Identidad · SafeTrade CDMX' };

export default function Verificar() {
  return (
    <Suspense fallback={null}>
      <VerificarPantalla />
    </Suspense>
  );
}
