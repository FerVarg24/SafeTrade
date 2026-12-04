'use client';

import { CheckCircle, DownloadSimple } from '@phosphor-icons/react';
import { useParams } from 'next/navigation';
import type { ReactNode } from 'react';
import { Button, ButtonLink, Chip, MoneyAmount, PageHeader, PageLayout, Surface, VerifiedBadge } from '@/components/ui';
import { useEnCliente } from '@/components/vender/cliente';
import { calcularComprobante, formatoMXN } from '@/lib/trade/fees';
import { puntoPorId, useActor, useTrato, useUsuario } from '@/lib/trade/store';
import type { Usuario } from '@/lib/trade/types';

// Sobre el papel todo va en su tinta (--paper-ink): el verde y el gris del fondo oscuro no se leen ahí.
// "Descargar comprobante" usa la impresión del navegador: en papel solo queda el recibo, en una página.
const IMPRESION = `
@media print {
  @page { margin: 16mm; }
  body * { visibility: hidden; }
  [data-testid="comprobante"], [data-testid="comprobante"] * { visibility: visible; }
  [data-testid="comprobante"] { position: absolute; inset: 0 auto auto 0; width: 100%; break-inside: avoid; }
}
`;

const fecha = (iso: string | undefined) =>
  iso
    ? new Intl.DateTimeFormat('es-MX', { dateStyle: 'long', timeStyle: 'short', timeZone: 'America/Mexico_City' }).format(
        new Date(iso),
      )
    : 'Sin fecha';

function Persona({ rol, usuario }: { rol: string; usuario: Usuario }) {
  return (
    <div className="flex flex-wrap items-center justify-between gap-2">
      <span className="flex flex-col">
        <span className="text-sm">{rol}</span>
        <span className="font-semibold">{usuario.nombre}</span>
      </span>
      {usuario.verificado ? <VerifiedBadge size="sm" className="border-paper-ink! text-paper-ink!" /> : null}
    </div>
  );
}

function Fila({ concepto, children, fuerte }: { concepto: string; children: ReactNode; fuerte?: boolean }) {
  return (
    <>
      <dt className={fuerte ? 'font-semibold' : undefined}>{concepto}</dt>
      <dd className="tabular text-right font-mono">{children}</dd>
    </>
  );
}

/** RF7: comprobante de la venta (o de la devolución), en papel: es el objeto que se guarda. Receta detail. */
export function ComprobanteVista() {
  const { id } = useParams<{ id: string }>();
  useActor();
  const enCliente = useEnCliente();
  const trato = useTrato(id);
  const vendedor = useUsuario(trato?.vendedorId ?? '');
  const comprador = useUsuario(trato?.compradorId ?? '');

  if (!enCliente) {
    return (
      <PageLayout recipe="flow">
        <p role="status" className="text-text-2">
          Cargando el comprobante…
        </p>
      </PageLayout>
    );
  }

  if (!trato || !vendedor || !comprador) {
    return (
      <PageLayout recipe="flow" header={<PageHeader title="No encontramos este trato" />}>
        <ButtonLink href="/" className="self-start">
          Volver al inicio
        </ButtonLink>
      </PageLayout>
    );
  }

  if (trato.estado !== 'liberado' && trato.estado !== 'devuelto') {
    return (
      <PageLayout
        recipe="flow"
        header={
          <PageHeader
            title="Aún no hay comprobante"
            lead="El comprobante aparece cuando se confirma la entrega o se registra un rechazo en sitio."
          />
        }
      >
        <ButtonLink href={`/t/${trato.id}/entrega`} className="self-start">
          Ir a la entrega
        </ButtonLink>
      </PageLayout>
    );
  }

  const devuelto = trato.estado === 'devuelto';
  const cuando = devuelto ? trato.fechas.devuelto : trato.fechas.liberado;
  const { precio, comision, neto } = calcularComprobante(trato, vendedor.plan, cuando ?? '');
  const punto = puntoPorId(trato.puntoId);
  const idChip = (
    <Chip size="sm">
      <span className="tabular">{trato.id}</span>
    </Chip>
  );

  return (
    <PageLayout
      recipe="detail"
      header={
        <PageHeader
          title={devuelto ? 'Comprobante de devolución' : 'Comprobante de entrega'}
          meta={idChip}
          lead={
            devuelto ? (
              `Rechazo en sitio: ${comprador.nombre.split(' ')[0]} recupera todo lo que pagó.`
            ) : (
              <span className="inline-flex items-center gap-2 font-semibold text-ok">
                <CheckCircle weight="fill" aria-hidden="true" className="size-5" />
                Transferencia exitosa
              </span>
            )
          }
        />
      }
      aside={
        <div className="flex flex-col gap-3">
          <Button onClick={() => window.print()}>
            <DownloadSimple aria-hidden="true" className="size-5" />
            Descargar comprobante
          </Button>
          <p className="text-sm text-text-2">Se guarda como PDF de una página desde el diálogo de impresión.</p>
          <ButtonLink href="/" variant="ghost" size="sm">
            Volver al inicio
          </ButtonLink>
        </div>
      }
    >
      <style>{IMPRESION}</style>
      <Surface tone="paper" data-testid="comprobante" className="flex flex-col gap-6">
        <div className="flex flex-wrap items-start justify-between gap-2 font-mono text-sm">
          <span>SafeTrade CDMX · Transacción Segura C2C</span>
          <span className="tabular">{trato.id}</span>
        </div>

        <div className="flex flex-col gap-1">
          <span className="text-sm">{devuelto ? 'Devuelto a la compradora' : 'Neto al vendedor'}</span>
          <MoneyAmount value={devuelto ? precio : neto} size="lg" className="[&>span]:text-current" />
        </div>

        <dl className="grid grid-cols-[1fr_auto] gap-x-6 gap-y-2 border-t border-paper-ink/20 pt-4">
          {devuelto ? (
            <>
              <Fila concepto="Precio de venta">{formatoMXN(precio)}</Fila>
              <Fila concepto="Devolución íntegra" fuerte>
                <MoneyAmount value={precio} size="sm" className="[&>span]:text-current" />
              </Fila>
            </>
          ) : (
            <>
              <Fila concepto="Precio de venta">{formatoMXN(precio)}</Fila>
              {vendedor.plan === 'plus' ? (
                <Fila concepto="Comisión SafeTrade CDMX">$0.00 · SafeTrade Plus</Fila>
              ) : (
                <Fila concepto="Comisión SafeTrade CDMX (7.4%)">− {formatoMXN(comision)}</Fila>
              )}
              <Fila concepto="Neto al vendedor" fuerte>
                <MoneyAmount value={neto} size="sm" className="[&>span]:text-current" />
              </Fila>
            </>
          )}
        </dl>

        <div className="grid gap-4 border-t border-paper-ink/20 pt-4 sm:grid-cols-2">
          <Persona rol="Vendedor" usuario={vendedor} />
          <Persona rol="Compradora" usuario={comprador} />
        </div>

        <dl className="grid gap-4 border-t border-paper-ink/20 pt-4 text-sm sm:grid-cols-2">
          <div className="flex flex-col gap-1">
            <dt>Fecha</dt>
            <dd className="font-semibold">{fecha(cuando)}</dd>
          </div>
          <div className="flex flex-col gap-1">
            <dt>Punto de encuentro</dt>
            <dd className="font-semibold">{punto?.nombre ?? 'Sin punto'}</dd>
            {punto ? <dd>{punto.direccion}</dd> : null}
          </div>
          {devuelto ? (
            <div className="flex flex-col gap-1 sm:col-span-2">
              <dt>Motivo del rechazo</dt>
              <dd className="font-semibold">{trato.motivoRechazo}</dd>
            </div>
          ) : null}
        </dl>
      </Surface>
    </PageLayout>
  );
}
