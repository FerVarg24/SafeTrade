'use client';

import { CheckCircle } from '@phosphor-icons/react';
import { ButtonLink, cx, PageHeader, PageLayout, Stat, Surface, VerifiedBadge } from '@/components/ui';
import { useEnCliente } from '@/components/vender/cliente';
import { enmascararCurp } from '@/components/verificar/curp';
import { calcularComprobante, formatoMXN } from '@/lib/trade/fees';
import { TRATO_DEMO } from '@/lib/trade/seed';
import { actualizarUsuario, useUsuario } from '@/lib/trade/store';
import type { Plan } from '@/lib/trade/types';

const PLANES: { id: Plan; titulo: string; detalle: string }[] = [
  { id: 'comision', titulo: 'Comisión 7.4% por venta concluida', detalle: 'Sin cuota mensual. Solo pagas si la venta se cierra.' },
  { id: 'plus', titulo: 'SafeTrade Plus · $95.00 MXN al mes', detalle: 'Ventas sin comisión. Conviene si vendes más de $1,284 al mes.' },
];

function iniciales(nombre: string) {
  return nombre
    .split(' ')
    .slice(0, 2)
    .map((p) => p[0])
    .join('');
}

/** Perfil del vendedor y SafeTrade Plus (RF10): una sola decisión, con el plan actual claro. */
export function Perfil() {
  const montado = useEnCliente();
  const gael = useUsuario('gael');

  if (!montado || !gael) return <p className="p-8 text-text-2">Cargando tu perfil…</p>;

  // Lo que cambia de verdad: la comisión de la próxima venta, con el precio del trato de la demo.
  const proxima = calcularComprobante(TRATO_DEMO, gael.plan);

  return (
    <PageLayout
      recipe="detail"
      header={<PageHeader title="Perfil" lead="Tu identidad verificada y cómo pagas a SafeTrade." />}
      aside={
        <Surface className="flex flex-col items-center gap-3 text-center">
          <span
            aria-hidden="true"
            className="flex size-20 items-center justify-center rounded-full bg-brand font-mono text-title text-brand-ink"
          >
            {iniciales(gael.nombre)}
          </span>
          <span className="font-semibold">{gael.nombre}</span>
          <span className="tabular font-mono text-sm text-text-2">{enmascararCurp(gael.curp)}</span>
          {gael.verificado ? <VerifiedBadge /> : null}
          <span className="text-sm text-text-2">Vende desde {gael.alcaldia}</span>
        </Surface>
      }
    >
      <Surface className="flex flex-col gap-6">
        <fieldset className="flex flex-col gap-3">
          <legend className="mb-2 font-mono text-lead font-medium">Tu plan</legend>
          {PLANES.map((p) => {
            const actual = gael.plan === p.id;
            return (
              <label
                key={p.id}
                className={cx(
                  'flex cursor-pointer items-start gap-3 rounded-md border p-4 has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-accent',
                  actual ? 'border-accent bg-surface-2' : 'border-line hover:border-line-strong',
                )}
              >
                <input
                  type="radio"
                  name="plan"
                  value={p.id}
                  checked={actual}
                  onChange={() => actualizarUsuario('gael', { plan: p.id })}
                  className="mt-1 size-4 accent-accent"
                />
                <span className="flex flex-col gap-1">
                  <span className="font-semibold">{p.titulo}</span>
                  <span className="text-sm text-text-2">{p.detalle}</span>
                </span>
                {actual ? (
                  <span className="ml-auto flex shrink-0 items-center gap-1 text-sm text-ok">
                    <CheckCircle weight="fill" aria-hidden="true" className="size-4" />
                    Tu plan actual
                  </span>
                ) : null}
              </label>
            );
          })}
        </fieldset>
        <dl className="grid gap-6 border-t border-line pt-4 sm:grid-cols-3" aria-live="polite">
          <Stat label="Próxima venta" value={formatoMXN(proxima.precio)} size="sm" />
          <Stat
            label="Comisión"
            value={gael.plan === 'plus' ? '$0.00 · SafeTrade Plus' : formatoMXN(proxima.comision)}
            size="sm"
          />
          <Stat label="Recibes" value={formatoMXN(proxima.neto)} size="sm" />
        </dl>
        <p className="text-sm text-text-2">
          El cambio aplica desde tu próximo comprobante.
        </p>
      </Surface>
      <ButtonLink href="/historial" variant="ghost" className="self-start">
        Ver tu historial
      </ButtonLink>
    </PageLayout>
  );
}
