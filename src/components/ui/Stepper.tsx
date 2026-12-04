import { Check } from '@phosphor-icons/react/ssr';
import Link from 'next/link';
import { cx, type Size } from './cx';

export type Paso = { id: string; label: string; href?: string };
export type EstadoPaso = 'hecho' | 'actual' | 'pendiente';

/** Pasos del trato. Vertical en el panel lateral; horizontal y compacto en la barra inferior a 390. */
export function Stepper({
  pasos,
  actual,
  orientation = 'vertical',
  size = 'md',
}: {
  pasos: Paso[];
  actual: number;
  orientation?: 'vertical' | 'horizontal';
  size?: Size;
}) {
  const vertical = orientation === 'vertical';
  return (
    <ol className={cx('flex', vertical ? 'flex-col gap-1' : 'w-full items-start justify-between gap-1')}>
      {pasos.map((paso, i) => {
        const estado: EstadoPaso = i < actual ? 'hecho' : i === actual ? 'actual' : 'pendiente';
        const marca = (
          <span
            aria-hidden="true"
            className={cx(
              'tabular flex shrink-0 items-center justify-center rounded-full font-mono text-xs font-medium',
              size === 'sm' ? 'size-6' : 'size-7',
              estado === 'hecho' && 'bg-ok text-ok-ink',
              estado === 'actual' && 'bg-text text-bg',
              estado === 'pendiente' && 'border border-line-strong text-text-2',
            )}
          >
            {estado === 'hecho' ? <Check weight="bold" className="size-3" /> : i + 1}
          </span>
        );
        const texto = (
          <span
            className={cx(
              vertical ? 'text-sm' : 'text-xs leading-tight',
              estado === 'actual' ? 'font-semibold text-text' : 'text-text-2',
            )}
          >
            {paso.label}
          </span>
        );
        const contenido = (
          <span className={cx('flex items-center', vertical ? 'gap-3 px-2 py-2' : 'flex-col gap-1 text-center')}>
            {marca}
            {texto}
          </span>
        );
        return (
          <li
            key={paso.id}
            aria-current={estado === 'actual' ? 'step' : undefined}
            className={cx(!vertical && 'flex-1', vertical && estado === 'actual' && 'rounded-sm bg-surface-2')}
          >
            {paso.href && estado === 'hecho' ? (
              <Link href={paso.href} className="block rounded-sm no-underline">
                {contenido}
              </Link>
            ) : (
              contenido
            )}
          </li>
        );
      })}
    </ol>
  );
}
