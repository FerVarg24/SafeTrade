import { Suspense, type ReactNode } from 'react';
import { DemoBadge } from './DemoBadge';
import { Logo } from './Logo';
import { NavBar, NavBarView } from './NavBar';

/** El marco de toda la app: logo anclado arriba en cada vista, navegación y el distintivo de demostración. */
export function AppShell({ children }: { children: ReactNode }) {
  return (
    <div className="flex min-h-dvh flex-col">
      <header className="sticky top-0 z-40 border-b border-line bg-bg">
        <div className="flex h-header items-center justify-between gap-4 px-4 md:px-6">
          <div className="flex items-center gap-3">
            <Logo />
            <span className="hidden sm:inline-flex">
              <DemoBadge />
            </span>
          </div>
          <Suspense fallback={<NavBarView pathname={null} />}>
            <NavBar />
          </Suspense>
        </div>
      </header>
      <div className="flex flex-1 flex-col">{children}</div>
      <footer className="border-t border-line px-4 py-3 text-center sm:hidden">
        <DemoBadge />
      </footer>
    </div>
  );
}
