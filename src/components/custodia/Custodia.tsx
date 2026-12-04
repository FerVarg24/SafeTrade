'use client';

import { CheckCircle, LockKey } from '@phosphor-icons/react';
import { useParams, useRouter, useSearchParams } from 'next/navigation';
import { useEffect, useState } from 'react';
import {
  Button,
  ButtonLink,
  Chip,
  MoneyAmount,
  PageHeader,
  PageLayout,
  Stat,
  Surface,
  VerifiedBadge,
} from '@/components/ui';
import { useEnCliente } from '@/components/vender/cliente';
import { pagar } from '@/lib/trade/machine';
import { actualizarTrato, puntoPorId, useActor, useTrato, useUsuario } from '@/lib/trade/store';
import type { EstadoTrato, Rol } from '@/lib/trade/types';

// Simulación (IDEA.md §9): "Pagar" espera unos segundos y la pasarela emite el ticket.
const PASARELA_MS = 1500;

const ANTES_DEL_PUNTO: EstadoTrato[] = ['borrador', 'verificado', 'match'];
const PAGADO: EstadoTrato[] = ['custodia', 'liberado', 'devuelto'];

/** Pago en custodia y ticket (RF5). Copia la pantalla fija /design-lock/ticket. */
export function Custodia() {
  const { id } = useParams<{ id: string }>();
  const como = useSearchParams().get('como');
  const actor = useActor();
  const router = useRouter();
  const montado = useEnCliente();
  const trato = useTrato(id);
  const vendedor = useUsuario(trato?.vendedorId ?? '');
  const comprador = useUsuario(trato?.compradorId ?? '');
  const [pagando, setPagando] = useState(false);
  const rol: Rol = como === 'vendedor' || como === 'comprador' ? como : (actor ?? 'comprador');

  // Si el trato aún no tiene punto confirmado, la entrada del enlace lo lleva a su paso.
  // Solo ya montado: en la hidratación el store devuelve la semilla del servidor (borrador).
  useEffect(() => {
    if (montado && trato && ANTES_DEL_PUNTO.includes(trato.estado)) router.replace(`/t/${trato.id}`);
  }, [montado, trato, router]);

  if (!montado) return <p className="p-8 text-text-2">Abriendo la custodia…</p>;

  if (!trato || !vendedor || !comprador) {
    return (
      <PageLayout recipe="flow" header={<PageHeader title="No encontramos este trato" lead="Revisa que el enlace esté completo." />}>
        <ButtonLink href="/" className="self-start">
          Volver al inicio
        </ButtonLink>
      </PageLayout>
    );
  }

  const punto = puntoPorId(trato.puntoId);
  const pagado = PAGADO.includes(trato.estado);

  function pagarConPasarela() {
    setPagando(true);
    setTimeout(() => {
      actualizarTrato(id, (t) => (t.estado === 'punto' ? pagar(t) : t));
      setPagando(false);
    }, PASARELA_MS);
  }

  const ticket = (
    <Surface tone="paper" className="flex flex-col gap-3">
      <span className="font-mono text-sm">Transacción Segura C2C</span>
      <span className="tabular font-mono text-title">{trato.id}</span>
      <span className="text-sm">{pagado ? 'Estatus: Retenido en Custodia' : 'Estatus: Esperando pago'}</span>
      <p className="text-sm">
        SafeTrade nunca recibe tu dinero: lo retiene la pasarela regulada y solo cuenta un pago ya liquidado. Nada de
        «Salvo Buen Cobro».
      </p>
    </Surface>
  );

  return (
    <PageLayout
      recipe="detail"
      header={
        <PageHeader
          title="Pago Retenido en Custodia"
          meta={
            <Chip size="sm">
              <span className="tabular">{trato.id}</span>
            </Chip>
          }
        />
      }
      aside={ticket}
    >
      <Surface className="flex flex-col gap-6">
        <div className="flex flex-col gap-1">
          <span className="text-sm text-text-2">
            {pagado ? 'Monto en custodia' : 'Monto a pagar'} · el precio acordado, sin cargos adicionales
          </span>
          <MoneyAmount value={trato.monto} size="lg" />
        </div>
        {pagado ? (
          <p className="flex items-start gap-2 font-semibold text-ok">
            <LockKey weight="fill" aria-hidden="true" className="mt-1 size-5 shrink-0" />
            Fondos asegurados: retenidos en custodia por la pasarela
          </p>
        ) : null}
        <dl className="grid gap-6 sm:grid-cols-2">
          <Stat label="Punto de encuentro" value={punto?.nombre ?? 'Sin punto'} hint={punto?.direccion} size="sm" />
          <Stat label="Horario" value={trato.horario ?? 'Por acordar'} size="sm" />
        </dl>
        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-line pt-4">
          <span className="flex flex-col">
            <span className="text-sm text-text-2">{rol === 'vendedor' ? 'Compradora' : 'Vendedor'}</span>
            <span className="font-semibold">{(rol === 'vendedor' ? comprador : vendedor).nombre}</span>
          </span>
          <VerifiedBadge size="sm" />
        </div>
      </Surface>

      {pagado ? (
        <ButtonLink href={`/t/${trato.id}/entrega`}>Ir a la entrega</ButtonLink>
      ) : rol === 'comprador' ? (
        <Button onClick={pagarConPasarela} disabled={pagando}>
          {pagando ? 'Confirmando con la pasarela…' : 'Pagar con pasarela regulada'}
        </Button>
      ) : (
        <p role="status" className="flex items-center gap-2 font-semibold text-text-2">
          <CheckCircle aria-hidden="true" className="size-5" />
          Esperando el pago del comprador
        </p>
      )}
    </PageLayout>
  );
}
