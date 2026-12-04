'use client';

import { useParams, usePathname } from 'next/navigation';
import type { ReactNode } from 'react';
import { useTrato } from '@/lib/trade/store';
import { PASOS_TRATO, TradeLayout } from './TradeLayout';

const SEGMENTO_A_PASO: Record<string, number> = { match: 1, punto: 2, custodia: 3, entrega: 4, comprobante: 4 };

/** Conecta TradeLayout con el trato guardado y la ruta actual. Va dentro de Suspense (useParams, usePathname). */
export function TradeFrame({ children }: { children: ReactNode }) {
  const { id } = useParams<{ id: string }>();
  const pathname = usePathname() ?? '';
  const trato = useTrato(id);
  if (!trato) return <>{children}</>;
  const segmento = pathname.split('/')[3] ?? '';
  return (
    <TradeLayout
      resumen={{ id: trato.id, concepto: trato.concepto, monto: trato.monto, estado: trato.estado }}
      pasos={PASOS_TRATO(trato.id)}
      actual={SEGMENTO_A_PASO[segmento] ?? 0}
    >
      {children}
    </TradeLayout>
  );
}
