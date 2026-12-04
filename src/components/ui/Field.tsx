import type { InputHTMLAttributes, ReactNode } from 'react';
import { cx, type Size } from './cx';

/** Campo de formulario: etiqueta arriba, ayuda o error abajo. Los errores dicen qué hacer, en español. */
export function Field({
  label,
  hint,
  error,
  size = 'md',
  mono,
  className,
  id,
  ...rest
}: Omit<InputHTMLAttributes<HTMLInputElement>, 'size'> & {
  label: string;
  hint?: ReactNode;
  error?: string;
  size?: Size;
  mono?: boolean;
  id: string;
}) {
  return (
    <div className={cx('flex flex-col gap-1', className)}>
      <label htmlFor={id} className="text-sm font-semibold">
        {label}
      </label>
      <input
        id={id}
        aria-invalid={error ? true : undefined}
        aria-describedby={hint || error ? `${id}-ayuda` : undefined}
        className={cx(
          'w-full rounded-sm border bg-bg px-3 text-text placeholder:text-text-2',
          size === 'sm' ? 'h-10 text-sm' : 'h-12 text-base',
          mono && 'tabular font-mono uppercase',
          error ? 'border-bad' : 'border-line-strong hover:border-text-2',
        )}
        {...rest}
      />
      {error ? (
        <span id={`${id}-ayuda`} className="text-sm text-bad">
          {error}
        </span>
      ) : hint ? (
        <span id={`${id}-ayuda`} className="text-sm text-text-2">
          {hint}
        </span>
      ) : null}
    </div>
  );
}
