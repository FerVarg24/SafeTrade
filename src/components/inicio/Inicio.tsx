import { ButtonLink } from '@/components/ui';
import { calcularComprobante, formatoMXN } from '@/lib/trade/fees';
import { TRATO_DEMO } from '@/lib/trade/seed';
import { CapturaTicket } from './CapturaTicket';
import { EscenaMapa } from './EscenaMapa';
import { FUENTE_SSC, PASOS, PERSONAS } from './datos';

function Fuente() {
  return (
    <p className="text-sm text-text-2">
      Policía Cibernética de la SSC, enero a mayo de 2026.{' '}
      <a href={FUENTE_SSC} target="_blank" rel="noopener noreferrer" className="underline hover:text-text">
        Fuente
      </a>
    </p>
  );
}

/** Inicio (RF1): receta landing-story con el kit, a partir de public/design-lock/landing/. */
export function Inicio() {
  const neto = formatoMXN(calcularComprobante(TRATO_DEMO, 'comision', '').neto).replace(' MXN', '');
  return (
    <div className="mx-auto flex w-full max-w-content flex-col gap-16 px-4 py-8 md:px-8 md:py-12">
      <section aria-labelledby="titulo-inicio" className="grid items-stretch gap-8 lg:grid-cols-[7fr_6fr] lg:gap-12">
        <EscenaMapa />
        <div className="flex flex-col justify-center gap-6">
          <p className="text-sm text-text-2">Para ventas por Marketplace, Instagram y WhatsApp en la CDMX</p>
          <h1 id="titulo-inicio" className="font-mono text-title font-medium tracking-tight md:text-display">
            Cerca de 9 mil reportes digitales en 2026. Tu venta no será uno.
          </h1>
          <p className="max-w-prose text-lead text-text-2">
            Cierra la venta con el pago retenido en una pasarela regulada, la identidad de la otra persona verificada y
            un punto de encuentro vigilado.
          </p>
          <div className="flex flex-wrap gap-3">
            <ButtonLink href="/vender">Crear trato seguro</ButtonLink>
            <ButtonLink href="#como-funciona" variant="ghost">
              Cómo funciona
            </ButtonLink>
          </div>
          <Fuente />
        </div>
      </section>

      <section aria-labelledby="titulo-custodia" className="grid items-center gap-8 lg:grid-cols-[2fr_3fr] lg:gap-12">
        <div className="flex flex-col gap-3">
          <h2 id="titulo-custodia" className="font-mono text-title font-medium tracking-tight">
            Fondos asegurados en las dos pantallas
          </h2>
          <p className="text-text-2">
            Daniela paga y el dinero queda retenido por la pasarela. En el punto, uno muestra el QR y el otro confirma:
            Gael cobra {neto} y Daniela recibe la sudadera.
          </p>
        </div>
        <CapturaTicket />
      </section>

      <section aria-labelledby="titulo-dato" className="flex flex-col gap-3 border-t border-line pt-8 md:flex-row md:items-baseline md:gap-8">
        <p className="tabular font-mono text-display font-medium" aria-hidden="true">
          2.º
        </p>
        <div className="flex flex-col gap-2">
          <h2 id="titulo-dato" className="text-lead font-semibold">
            El fraude es el segundo ciberdelito más frecuente en la CDMX.
          </h2>
          <Fuente />
        </div>
      </section>

      <section id="como-funciona" aria-labelledby="titulo-pasos" className="flex scroll-mt-header flex-col gap-8">
        <h2 id="titulo-pasos" className="font-mono text-title font-medium tracking-tight">
          Seis pasos, de copiar un enlace a cobrar
        </h2>
        <ol className="grid gap-x-12 gap-y-6 md:grid-cols-2">
          {PASOS.map((paso, i) => (
            <li key={paso.titulo} className="flex gap-4 border-t border-line pt-4">
              <span className="tabular font-mono text-text-2">{String(i + 1).padStart(2, '0')}</span>
              <span className="flex flex-col gap-1">
                <span className="font-semibold">{paso.titulo}</span>
                <span className="text-text-2">{paso.texto}</span>
              </span>
            </li>
          ))}
        </ol>
      </section>

      <section aria-labelledby="titulo-quien" className="flex flex-col gap-8">
        <h2 id="titulo-quien" className="font-mono text-title font-medium tracking-tight">
          Para quien vende y para quien compra
        </h2>
        <div className="grid gap-8 md:grid-cols-2">
          {PERSONAS.map((p) => (
            <div key={p.quien} className="flex flex-col gap-2 border-t border-line pt-4">
              <p className="font-semibold">{p.quien}</p>
              <p className="text-text-2">{p.necesita}</p>
            </div>
          ))}
        </div>
      </section>

      <section
        aria-labelledby="titulo-cierre"
        className="flex flex-col items-start gap-6 border-t border-line pt-8 md:flex-row md:items-center md:justify-between"
      >
        <h2 id="titulo-cierre" className="font-mono text-title font-medium tracking-tight">
          Cierra la próxima venta con el pago retenido.
        </h2>
        <ButtonLink href="/vender">Crear trato seguro</ButtonLink>
      </section>
    </div>
  );
}
