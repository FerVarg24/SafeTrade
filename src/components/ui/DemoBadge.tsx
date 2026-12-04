import { cx, type Size } from './cx';

/** El único aviso de simulación de toda la app (decisión ST-003 de PROJECT.md). */
export function DemoBadge({ size = 'sm' }: { size?: Size }) {
  return (
    <span
      title="Pagos, custodia, verificación de identidad y C5 son simulados"
      className={cx(
        'inline-flex items-center rounded-sm border border-line font-mono text-text-2 whitespace-nowrap',
        size === 'sm' ? 'h-6 px-2 text-xs' : 'h-8 px-3 text-sm',
      )}
    >
      Modo demostración
    </span>
  );
}
