import type { Metadata } from 'next';
import Link from 'next/link';
import { PageHeader, PageLayout } from '@/components/ui';

export const metadata: Metadata = { title: 'Design lock · SafeTrade CDMX' };

const PANTALLAS = [
  { href: '/design-lock/mapa', titulo: 'Punto seguro', receta: 'map + panel · la pantalla wow' },
  { href: '/design-lock/identidad', titulo: 'Valida tu Identidad', receta: 'flow · formulario' },
  { href: '/design-lock/ticket', titulo: 'Pago Retenido en Custodia', receta: 'detail · ticket con QR' },
];

export default function DesignLockIndex() {
  return (
    <PageLayout
      recipe="list"
      header={<PageHeader title="Pantallas fijas" lead="Cada pantalla nueva copia la de su receta (DESIGN.md)." />}
    >
      <ul className="flex flex-col divide-y divide-line border-y border-line">
        {PANTALLAS.map((p) => (
          <li key={p.href}>
            <Link href={p.href} className="flex flex-wrap items-baseline justify-between gap-2 py-4 no-underline hover:text-accent">
              <span className="font-semibold">{p.titulo}</span>
              <span className="font-mono text-sm text-text-2">{p.receta}</span>
            </Link>
          </li>
        ))}
      </ul>
    </PageLayout>
  );
}
