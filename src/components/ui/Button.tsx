import Link from 'next/link';
import type { ButtonHTMLAttributes, ReactNode } from 'react';
import { cx, type Size } from './cx';

type Variant = 'primary' | 'secondary' | 'ghost';

const base =
  'inline-flex items-center justify-center gap-2 rounded-sm font-sans font-semibold no-underline transition-transform duration-150 active:translate-y-px disabled:cursor-not-allowed';

const sizes: Record<Size, string> = {
  sm: 'h-10 px-4 text-sm',
  md: 'h-12 px-6 text-base',
};

// El turquesa (accent) es solo para la acción principal de cada pantalla. Una por pantalla.
const variants: Record<Variant, string> = {
  primary:
    'bg-accent text-accent-ink hover:bg-accent-hover disabled:bg-disabled disabled:text-disabled-ink',
  secondary:
    'bg-brand text-brand-ink border border-brand-line/40 hover:border-brand-line disabled:bg-disabled disabled:text-disabled-ink',
  ghost: 'border border-line text-text hover:border-line-strong disabled:text-disabled-ink',
};

export function buttonClass(variant: Variant = 'primary', size: Size = 'md', className?: string) {
  return cx(base, sizes[size], variants[variant], className);
}

type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & { variant?: Variant; size?: Size };

export function Button({ variant = 'primary', size = 'md', className, type = 'button', ...rest }: ButtonProps) {
  return <button type={type} className={buttonClass(variant, size, className)} {...rest} />;
}

export function ButtonLink({
  href,
  variant = 'primary',
  size = 'md',
  className,
  children,
}: {
  href: string;
  variant?: Variant;
  size?: Size;
  className?: string;
  children: ReactNode;
}) {
  return (
    <Link href={href} className={buttonClass(variant, size, className)}>
      {children}
    </Link>
  );
}
