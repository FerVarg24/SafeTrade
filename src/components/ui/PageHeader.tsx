import type { ReactNode } from 'react';
import { cx, type Size } from './cx';

export function PageHeader({
  title,
  lead,
  meta,
  actions,
  size = 'md',
}: {
  title: string;
  lead?: ReactNode;
  meta?: ReactNode;
  actions?: ReactNode;
  size?: Size;
}) {
  return (
    <header className="flex flex-wrap items-end justify-between gap-4">
      <div className="flex min-w-0 flex-col gap-2">
        {meta ? <div className="flex flex-wrap items-center gap-2">{meta}</div> : null}
        <h1 className={cx('font-mono font-medium tracking-tight', size === 'sm' ? 'text-lead' : 'text-title')}>
          {title}
        </h1>
        {lead ? <p className="max-w-prose text-text-2">{lead}</p> : null}
      </div>
      {actions ? <div className="flex flex-wrap gap-3">{actions}</div> : null}
    </header>
  );
}
