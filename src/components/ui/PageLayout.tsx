import type { ReactNode } from 'react';
import { cx } from './cx';

/** Una receta por tipo de pantalla (DESIGN.md › Screens). Ninguna vista arma su propio marco. */
export type Receta = 'flow' | 'detail' | 'list' | 'map';

export function PageLayout({
  recipe,
  header,
  aside,
  children,
}: {
  recipe: Receta;
  header?: ReactNode;
  aside?: ReactNode;
  children: ReactNode;
}) {
  if (recipe === 'map') {
    // Mapa a sangre con un panel de decisión: lista a la izquierda desde 1024, debajo del mapa a 390.
    return (
      <div className="flex flex-1 flex-col lg:flex-row">
        <section className="flex w-full flex-col gap-6 border-line p-4 md:p-6 lg:order-first lg:max-w-list lg:border-r">
          {header}
          {aside}
        </section>
        <div className="relative order-first h-map w-full lg:order-none lg:h-auto lg:flex-1">{children}</div>
      </div>
    );
  }
  return (
    <div
      className={cx(
        'mx-auto flex w-full flex-col gap-8 px-4 py-6 md:px-8 md:py-8',
        recipe === 'flow' ? 'max-w-form' : 'max-w-content',
      )}
    >
      {header}
      {recipe === 'detail' && aside ? (
        <div className="grid gap-6 lg:grid-cols-5">
          <div className="flex flex-col gap-6 lg:col-span-3">{children}</div>
          <div className="flex flex-col gap-6 lg:col-span-2">{aside}</div>
        </div>
      ) : (
        children
      )}
    </div>
  );
}
