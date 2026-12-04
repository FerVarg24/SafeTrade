import type { HTMLAttributes } from 'react';
import { cx, type Size } from './cx';

/** El único nivel de contenedor: fondo surface con línea fina. Nunca una Surface dentro de otra. */
export function Surface({
  size = 'md',
  tone = 'surface',
  className,
  ...rest
}: HTMLAttributes<HTMLDivElement> & { size?: Size; tone?: 'surface' | 'paper' }) {
  return (
    <div
      className={cx(
        'rounded-md border',
        tone === 'paper' ? 'border-transparent bg-paper text-paper-ink' : 'border-line bg-surface',
        size === 'sm' ? 'p-4' : 'p-6',
        className,
      )}
      {...rest}
    />
  );
}
