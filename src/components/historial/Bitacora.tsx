'use client';

import { CaretRight } from '@phosphor-icons/react';
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import { useEffect } from 'react';
import { ButtonLink, MoneyAmount, PageHeader, PageLayout, TradeStatusChip, VerifiedBadge } from '@/components/ui';
import { useEnCliente } from '@/components/vender/cliente';
import { guardarTrato, useActor, useTratos, useUsuario } from '@/lib/trade/store';
import type { Rol, Trato } from '@/lib/trade/types';
import { TRATOS_PASADOS } from './pasados';

// En la demo cada rol es una persona: Gael vende, Daniela compra.
const USUARIO_POR_ROL: Record<Rol, string> = { vendedor: 'gael', comprador: 'daniela' };
const TERMINADO = ['liberado', 'devuelto'];

const fechaCorta = new Intl.DateTimeFormat('es-MX', { day: 'numeric', month: 'short', year: 'numeric' });

function ultimaFecha(t: Trato): string {
  return Object.values(t.fechas).filter(Boolean).sort().at(-1) ?? '';
}

function Fila({ trato, usuarioId }: { trato: Trato; usuarioId: string }) {
  const vendo = trato.vendedorId === usuarioId;
  const otro = useUsuario(vendo ? trato.compradorId : trato.vendedorId);
  const fecha = ultimaFecha(trato);
  const href = TERMINADO.includes(trato.estado) ? `/t/${trato.id}/comprobante` : `/t/${trato.id}`;
  return (
    <li>
      <Link
        href={href}
        className="grid grid-cols-1 gap-2 py-4 no-underline hover:bg-surface md:grid-cols-12 md:items-center md:gap-4 md:px-2"
      >
        <span className="flex flex-col md:col-span-2">
          <span className="tabular font-mono text-sm">{fecha ? fechaCorta.format(new Date(fecha)) : ''}</span>
          <span className="tabular font-mono text-xs text-text-2">{trato.id}</span>
        </span>
        <span className="flex min-w-0 flex-col md:col-span-4">
          <span className="truncate font-semibold">{trato.concepto}</span>
          <span className="flex flex-wrap items-center gap-2 text-sm text-text-2">
            {vendo ? 'Vendiste a' : 'Compraste a'} {otro?.nombre ?? 'otra persona'}
            {/* Pasar de borrador exige que las dos identidades estén verificadas. */}
            {otro?.verificado || trato.estado !== 'borrador' ? <VerifiedBadge size="sm" /> : null}
          </span>
        </span>
        <span className="md:col-span-3 md:text-right">
          <MoneyAmount value={trato.monto} size="sm" />
        </span>
        <span className="flex items-center justify-between gap-2 md:col-span-3 md:justify-end">
          <TradeStatusChip estado={trato.estado} size="sm" />
          <CaretRight aria-hidden="true" className="size-4 text-text-2" />
        </span>
      </Link>
    </li>
  );
}

/** Bitácora (RF9): ventas y compras de quien usa esta pestaña, la más reciente primero. */
export function Bitacora() {
  const como = useSearchParams().get('como');
  const actor = useActor();
  const montado = useEnCliente();
  const tratos = useTratos();
  const rol: Rol = como === 'vendedor' || como === 'comprador' ? como : (actor ?? 'vendedor');
  const usuarioId = USUARIO_POR_ROL[rol];

  // Los tratos anteriores de la demo se guardan una vez; después viven en localStorage como los demás.
  useEffect(() => {
    if (!montado) return;
    const ids = new Set(tratos.map((t) => t.id));
    for (const t of TRATOS_PASADOS) if (!ids.has(t.id)) guardarTrato(t);
  }, [montado, tratos]);

  const mios = tratos
    .filter((t) => t.vendedorId === usuarioId || t.compradorId === usuarioId)
    .sort((a, b) => ultimaFecha(b).localeCompare(ultimaFecha(a)));

  return (
    <PageLayout
      recipe="list"
      header={
        <PageHeader
          title="Historial"
          lead={rol === 'vendedor' ? 'Tus ventas, terminadas y en curso.' : 'Tus compras, terminadas y en curso.'}
        />
      }
    >
      {!montado ? (
        <p className="text-text-2">Cargando tu historial…</p>
      ) : mios.length === 0 ? (
        <div className="flex flex-col items-start gap-4">
          <p className="text-text-2">Aún no tienes tratos. Cuando cierres uno, aquí queda su registro.</p>
          <ButtonLink href="/vender">Crear trato seguro</ButtonLink>
        </div>
      ) : (
        <ul aria-label="Tratos" className="flex flex-col divide-y divide-line border-y border-line">
          {mios.map((t) => (
            <Fila key={t.id} trato={t} usuarioId={usuarioId} />
          ))}
        </ul>
      )}
    </PageLayout>
  );
}
