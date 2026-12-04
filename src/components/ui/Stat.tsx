import type { ReactNode } from 'react';
import { cx, type Size } from './cx';

export function Stat({
  label,
  value,
  hint,
  size = 'md',
}: {
  label: string;
  value: ReactNode;
  hint?: ReactNode;
  size?: Size;
}) {
  return (
    <div className="flex flex-col gap-1">
      <span className="text-sm text-text-2">{label}</span>
      <span className={cx('tabular font-mono font-medium', size === 'sm' ? 'text-base' : 'text-lead')}>{value}</span>
      {hint ? <span className="text-xs text-text-2">{hint}</span> : null}
    </div>
  );
}
