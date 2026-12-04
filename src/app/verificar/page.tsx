import type { Metadata } from 'next';
import { Suspense } from 'react';
import { PageHeader, PageLayout } from '@/components/ui';
import { VerificarFlujo } from '@/components/verificar/VerificarFlujo';

export const metadata: Metadata = { title: 'Valida tu Identidad · SafeTrade CDMX' };

export default function Verificar() {
  return (
    <PageLayout
      recipe="flow"
      header={
        <PageHeader
          title="Valida tu Identidad"
          lead="Toma un minuto: confirma quién eres para que la otra persona sepa que eres real."
        />
      }
    >
      <Suspense fallback={null}>
        <VerificarFlujo />
      </Suspense>
    </PageLayout>
  );
}
