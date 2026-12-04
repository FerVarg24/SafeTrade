'use client';

import { List } from '@phosphor-icons/react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { cx } from './cx';

export const VISTAS = [
  { href: '/', label: 'Inicio' },
  { href: '/vender', label: 'Vender' },
  { href: '/historial', label: 'Historial' },
  { href: '/perfil', label: 'Perfil' },
] as const;

function activa(pathname: string, href: string) {
  return href === '/' ? pathname === '/' : pathname.startsWith(href);
}

/** Vistas en control segmentado desde 768; a 390 se vuelven un menú. Se envuelve en Suspense (usePathname). */
export function NavBar() {
  const pathname = usePathname();
  return <NavBarView pathname={pathname} />;
}

export function NavBarView({ pathname }: { pathname: string | null }) {
  const actual = pathname ?? '';
  return (
    <>
      <nav aria-label="Principal" className="hidden md:block">
        <ul className="flex items-center gap-1 rounded-md border border-line p-1">
          {VISTAS.map((v) => {
            const on = activa(actual, v.href);
            return (
              <li key={v.href}>
                <Link
                  href={v.href}
                  aria-current={on ? 'page' : undefined}
                  className={cx(
                    'flex h-8 items-center rounded-sm px-3 text-sm no-underline',
                    on ? 'bg-surface-2 font-semibold text-text' : 'text-text-2 hover:text-text',
                  )}
                >
                  {v.label}
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>
      <details className="relative md:hidden">
        <summary className="flex h-10 cursor-pointer list-none items-center gap-2 rounded-sm border border-line px-3 text-sm">
          <List aria-hidden="true" className="size-4" />
          Menú
        </summary>
        <ul className="absolute right-0 z-50 mt-2 flex w-48 flex-col rounded-md border border-line bg-surface p-1">
          {VISTAS.map((v) => {
            const on = activa(actual, v.href);
            return (
              <li key={v.href}>
                <Link
                  href={v.href}
                  aria-current={on ? 'page' : undefined}
                  className={cx(
                    'flex h-10 items-center rounded-sm px-3 text-sm no-underline',
                    on ? 'bg-surface-2 font-semibold' : 'text-text-2',
                  )}
                >
                  {v.label}
                </Link>
              </li>
            );
          })}
        </ul>
      </details>
    </>
  );
}
