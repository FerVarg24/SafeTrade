import { SealCheck } from '@phosphor-icons/react/ssr';
import { cx, type Size } from './cx';

/** Insignia "Identidad Verificada" (RF2). Solo aparece cuando la identidad ya pasó. */
export function VerifiedBadge({ size = 'md', className }: { size?: Size; className?: string }) {
  return (
    <span
      className={cx(
        'inline-flex items-center gap-1 rounded-sm bg-ok font-sans font-semibold text-ok-ink whitespace-nowrap',
        size === 'sm' ? 'h-6 px-2 text-xs' : 'h-8 px-3 text-sm',
        className,
      )}
    >
      <SealCheck weight="fill" aria-hidden="true" className={size === 'sm' ? 'size-3' : 'size-4'} />
      Identidad Verificada
    </span>
  );
}
