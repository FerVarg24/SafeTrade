'use client';

import { CheckCircle } from '@phosphor-icons/react';
import { useParams, useRouter, useSearchParams } from 'next/navigation';
import { useEffect } from 'react';
import { Button, ButtonLink, cx, MoneyAmount, PageHeader, PageLayout, Surface, VerifiedBadge } from '@/components/ui';
import { useEnCliente } from '@/components/vender/cliente';
import { confirmarMatch } from '@/lib/trade/machine';
import { actualizarTrato, useActor, useTrato, useUsuario } from '@/lib/trade/store';
import type { Rol, Usuario } from '@/lib/trade/types';

const DESPUES_DEL_MATCH = ['match', 'punto', 'custodia', 'liberado', 'devuelto'];

function iniciales(nombre: string) {
  return nombre
    .split(' ')
    .slice(0, 2)
    .map((p) => p[0])
    .join('');
}

function Parte({ usuario, rol, confirmo, esYo }: { usuario: Usuario; rol: Rol; confirmo: boolean; esYo: boolean }) {
  return (
    <Surface className="flex flex-col items-center gap-3 text-center">
      <span
        aria-hidden="true"
        className="flex size-16 items-center justify-center rounded-full bg-brand font-mono text-lead text-brand-ink"
      >
        {iniciales(usuario.nombre)}
      </span>
      <span className="text-sm text-text-2">
        {rol === 'vendedor' ? 'Vende' : 'Compra'}
        {esYo ? ' · tú' : ''}
      </span>
      <span className="font-semibold">{usuario.nombre}</span>
      {usuario.verificado ? <VerifiedBadge size="sm" /> : <span className="text-sm text-warn">Sin verificar</span>}
      <span className={cx('flex items-center gap-1 text-sm', confirmo ? 'text-ok' : 'text-text-2')}>
        {confirmo ? <CheckCircle weight="fill" aria-hidden="true" className="size-4" /> : null}
        {confirmo ? 'Confirmó el Match' : 'Esperando confirmación'}
      </span>
    </Surface>
  );
}

/** Sala de Match (RF3): las dos partes verificadas frente a frente; avanza sola cuando ambas confirman. */
export function SalaMatch() {
  const { id } = useParams<{ id: string }>();
  const como = useSearchParams().get('como');
  const actor = useActor();
  const router = useRouter();
  const montado = useEnCliente();
  const trato = useTrato(id);
  const vendedor = useUsuario(trato?.vendedorId ?? '');
  const comprador = useUsuario(trato?.compradorId ?? '');
  const rol: Rol = como === 'vendedor' || como === 'comprador' ? como : (actor ?? 'comprador');

  // Cuando la otra pestaña completa el Match, el evento storage actualiza el trato y esta pestaña avanza sola.
  useEffect(() => {
    if (trato && DESPUES_DEL_MATCH.includes(trato.estado)) router.replace(`/t/${trato.id}/punto`);
  }, [trato, router]);

  if (!montado) return <p className="p-8 text-text-2">Abriendo la Sala de Match…</p>;

  if (!trato || !vendedor || !comprador) {
    return (
      <PageLayout recipe="flow" header={<PageHeader title="No encontramos este trato" lead="Revisa que el enlace esté completo." />}>
        <ButtonLink href="/" className="self-start">
          Volver al inicio
        </ButtonLink>
      </PageLayout>
    );
  }

  const otro = rol === 'vendedor' ? comprador : vendedor;
  const yoConfirme = trato.confirmaciones[rol];
  const listo = trato.estado === 'verificado';

  return (
    <PageLayout
      recipe="detail"
      header={
        <PageHeader
          title="Sala de Match"
          lead="Revisa que la otra persona sea quien dice ser. El trato sigue cuando los dos confirman."
        />
      }
    >
      <div className="grid items-center gap-4 md:grid-cols-3">
        <Parte usuario={vendedor} rol="vendedor" confirmo={trato.confirmaciones.vendedor} esYo={rol === 'vendedor'} />
        <div className="flex flex-col items-center gap-1 text-center">
          <span className="text-sm text-text-2">{trato.concepto}</span>
          <MoneyAmount value={trato.monto} size="md" />
          <span className="tabular font-mono text-xs text-text-2">{trato.id}</span>
        </div>
        <Parte usuario={comprador} rol="comprador" confirmo={trato.confirmaciones.comprador} esYo={rol === 'comprador'} />
      </div>
      <div className="flex flex-col items-center gap-2">
        {yoConfirme ? (
          <p role="status" className="font-semibold text-text-2">
            Esperando a {otro.nombre.split(' ')[0]}…
          </p>
        ) : (
          <Button
            className="w-full md:w-auto"
            disabled={!listo}
            onClick={() => actualizarTrato(trato.id, (t) => confirmarMatch(t, rol))}
          >
            Confirmar Match
          </Button>
        )}
        {!listo ? (
          <p className="text-sm text-text-2">Falta que las dos identidades estén verificadas.</p>
        ) : null}
      </div>
    </PageLayout>
  );
}
