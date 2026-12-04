import Link from 'next/link';
import { cx, type Size } from './cx';

/** Pin de ubicación con candado, plano en dos tonos (cobalto y turquesa), sin degradado. */
export function LogoMark({ size = 'md', className }: { size?: Size; className?: string }) {
  return (
    <svg
      viewBox="0 0 32 38"
      aria-hidden="true"
      className={cx(size === 'sm' ? 'h-6 w-5' : 'h-8 w-7', 'shrink-0', className)}
    >
      <path d="M16 36C16 36 3 22.5 3 14.5a13 13 0 0 1 26 0C29 22.5 16 36 16 36Z" className="fill-brand" />
      <path
        d="M11.5 15v-2.2a4.5 4.5 0 0 1 9 0V15"
        fill="none"
        strokeWidth="2.2"
        strokeLinecap="round"
        className="stroke-accent"
      />
      <path
        d="M10.5 15h11a1.5 1.5 0 0 1 1.5 1.5v4a2 2 0 0 1-2 2h-10a2 2 0 0 1-2-2v-4a1.5 1.5 0 0 1 1.5-1.5Z"
        className="fill-accent"
      />
    </svg>
  );
}

export function Logo({ size = 'md' }: { size?: Size }) {
  return (
    <Link href="/" className="flex items-center gap-2 rounded-sm text-text no-underline" aria-label="SafeTrade CDMX, inicio">
      <LogoMark size={size} />
      <span className={cx('font-mono font-medium tracking-tight', size === 'sm' ? 'text-sm' : 'text-base')}>
        SafeTrade CDMX
      </span>
    </Link>
  );
}
