import type { ReactNode } from 'react';
import { cx, type Size } from './cx';

export type ChipTone = 'neutral' | 'brand' | 'ok' | 'warn' | 'bad';

const tones: Record<ChipTone, string> = {
  neutral: 'border border-line text-text-2',
  brand: 'bg-brand text-brand-ink',
  ok: 'bg-ok text-ok-ink',
  warn: 'bg-warn text-warn-ink',
  bad: 'bg-bad text-bad-ink',
};

export function Chip({
  tone = 'neutral',
  size = 'md',
  icon,
  children,
  className,
}: {
  tone?: ChipTone;
  size?: Size;
  icon?: ReactNode;
  children: ReactNode;
  className?: string;
}) {
  return (
    <span
      className={cx(
        'inline-flex items-center gap-1 rounded-sm font-mono font-medium whitespace-nowrap',
        size === 'sm' ? 'h-6 px-2 text-xs' : 'h-8 px-3 text-sm',
        tones[tone],
        className,
      )}
    >
      {icon}
      {children}
    </span>
  );
}
