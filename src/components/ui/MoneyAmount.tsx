import { formatoMXN } from '@/lib/trade/fees';
import { cx } from './cx';

type MoneySize = 'sm' | 'md' | 'lg';

const sizes: Record<MoneySize, string> = {
  sm: 'text-base',
  md: 'text-title',
  lg: 'text-display',
};

/** Montos siempre como `$1,200.00 MXN`, en mono con cifras tabulares. */
export function MoneyAmount({
  value,
  size = 'md',
  sign,
  className,
}: {
  value: number;
  size?: MoneySize;
  sign?: '+' | '−';
  className?: string;
}) {
  const [num, cur] = formatoMXN(value).split(' ');
  return (
    <span className={cx('tabular font-mono font-medium tracking-tight', sizes[size], className)}>
      {sign ? `${sign} ` : ''}
      {num}
      <span className="ml-1 text-sm text-text-2">{cur}</span>
    </span>
  );
}
