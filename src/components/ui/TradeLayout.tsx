import type { ReactNode } from 'react';
import type { EstadoTrato } from '@/lib/trade/types';
import { MoneyAmount } from './MoneyAmount';
import { Stepper, type Paso } from './Stepper';
import { TradeStatusChip } from './TradeStatusChip';

export const PASOS_TRATO = (id: string): Paso[] => [
  { id: 'identidad', label: 'Identidad', href: `/t/${id}` },
  { id: 'match', label: 'Match', href: `/t/${id}/match` },
  { id: 'punto', label: 'Punto seguro', href: `/t/${id}/punto` },
  { id: 'custodia', label: 'Custodia', href: `/t/${id}/custodia` },
  { id: 'entrega', label: 'Entrega', href: `/t/${id}/entrega` },
];

export type ResumenTrato = { id: string; concepto: string; monto: number; estado: EstadoTrato };

/** Panel lateral del trato con sus pasos (figura 1.3); a 390 los pasos bajan a una barra inferior fija. */
export function TradeLayout({
  resumen,
  pasos,
  actual,
  children,
}: {
  resumen: ResumenTrato;
  pasos: Paso[];
  actual: number;
  children: ReactNode;
}) {
  return (
    <div className="flex flex-1">
      <aside className="hidden w-full max-w-panel shrink-0 flex-col gap-6 border-r border-line p-6 md:flex">
        <div className="flex flex-col gap-2">
          <span className="tabular font-mono text-sm text-text-2">{resumen.id}</span>
          <p className="font-semibold">{resumen.concepto}</p>
          <MoneyAmount value={resumen.monto} size="md" />
          <div>
            <TradeStatusChip estado={resumen.estado} size="sm" />
          </div>
        </div>
        <nav aria-label="Pasos del trato" className="border-t border-line pt-4">
          <Stepper pasos={pasos} actual={actual} />
        </nav>
      </aside>
      <div className="flex min-w-0 flex-1 flex-col pb-bottombar md:pb-0">
        <div className="flex items-center justify-between gap-3 border-b border-line px-4 py-3 md:hidden">
          <span className="min-w-0 truncate text-sm font-semibold">{resumen.concepto}</span>
          <MoneyAmount value={resumen.monto} size="sm" />
        </div>
        {children}
      </div>
      <nav
        aria-label="Pasos del trato"
        className="fixed inset-x-0 bottom-0 z-30 flex h-bottombar items-center border-t border-line bg-bg px-2 md:hidden"
      >
        <Stepper pasos={pasos} actual={actual} orientation="horizontal" size="sm" />
      </nav>
    </div>
  );
}
