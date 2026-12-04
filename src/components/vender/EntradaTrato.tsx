'use client';

import { useParams, useRouter, useSearchParams } from 'next/navigation';
import { useEffect } from 'react';
import { ButtonLink, PageHeader, PageLayout, Surface } from '@/components/ui';
import { verificar } from '@/lib/trade/machine';
import { actualizarTrato, useActor, useTrato, useUsuario } from '@/lib/trade/store';
import type { EstadoTrato, Rol } from '@/lib/trade/types';
import { useEnCliente } from './cliente';

const PASO_POR_ESTADO: Partial<Record<EstadoTrato, string>> = {
  verificado: 'match',
  match: 'punto',
  punto: 'custodia',
  custodia: 'entrega',
  liberado: 'comprobante',
  devuelto: 'comprobante',
};

/**
 * Entrada del enlace `/t/ID?como=comprador`: manda a la compradora sin verificar a `/verificar?t=ID`
 * y a cualquiera verificado al paso en que va el trato. Si ya están los dos verificados y el trato sigue
 * en borrador, aplica `verificar` aquí (ST-005 solo marca al usuario y vuelve a `/t/ID`).
 */
export function EntradaTrato() {
  const { id } = useParams<{ id: string }>();
  const como = useSearchParams().get('como');
  const actor = useActor();
  const router = useRouter();
  const trato = useTrato(id);
  const vendedor = useUsuario(trato?.vendedorId ?? '');
  const comprador = useUsuario(trato?.compradorId ?? '');
  const montado = useEnCliente();
  const rol: Rol = como === 'vendedor' || como === 'comprador' ? como : (actor ?? 'comprador');

  useEffect(() => {
    if (!montado || !trato || !vendedor || !comprador) return;
    if (rol === 'comprador' && !comprador.verificado) {
      router.replace(`/verificar?t=${trato.id}`);
      return;
    }
    let estado = trato.estado;
    if (estado === 'borrador' && vendedor.verificado && comprador.verificado) {
      estado = actualizarTrato(trato.id, (t) => (t.estado === 'borrador' ? verificar(t) : t)).estado;
    }
    const paso = PASO_POR_ESTADO[estado];
    if (paso) router.replace(`/t/${trato.id}/${paso}`);
  }, [montado, trato, vendedor, comprador, rol, router]);

  if (!montado) return <Cargando texto="Abriendo el trato…" />;

  if (!trato) {
    return (
      <PageLayout
        recipe="flow"
        header={
          <PageHeader
            title="No encontramos este trato"
            lead="Revisa que el enlace esté completo. Si te llegó por WhatsApp o Instagram, pide que te lo copien de nuevo."
          />
        }
      >
        <Surface size="sm" className="flex flex-col gap-1 text-sm">
          <span className="text-text-2">Un enlace de trato seguro se ve así:</span>
          <span className="tabular break-all font-mono">safetrade…/t/ST-20481?como=comprador</span>
          <span className="text-text-2">ST- y cinco números. El que abriste ({id}) no existe en este navegador.</span>
        </Surface>
        <ButtonLink href="/" className="self-start">
          Volver al inicio
        </ButtonLink>
      </PageLayout>
    );
  }

  if (rol === 'vendedor' && trato.estado === 'borrador') {
    return (
      <PageLayout
        recipe="flow"
        header={
          <PageHeader
            title="Esperando a tu comprador"
            lead={`${comprador?.nombre.split(' ')[0] ?? 'Tu comprador'} todavía no valida su identidad. En cuanto lo haga, los dos pasan a la Sala de Match.`}
          />
        }
      >
        <Surface size="sm" className="text-sm text-text-2">
          Comparte este enlace si aún no lo tiene:{' '}
          <span className="tabular break-all font-mono text-text">/t/{trato.id}?como=comprador</span>
        </Surface>
      </PageLayout>
    );
  }

  return <Cargando texto="Llevándote al paso del trato…" />;
}

function Cargando({ texto }: { texto: string }) {
  return (
    <PageLayout recipe="flow">
      <p role="status" className="text-text-2">
        {texto}
      </p>
    </PageLayout>
  );
}
