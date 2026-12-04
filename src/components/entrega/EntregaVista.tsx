'use client';

import { LockKey } from '@phosphor-icons/react';
import { useParams, useRouter, useSearchParams } from 'next/navigation';
import { useEffect, useRef, useState } from 'react';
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
import { calcularComprobante, formatoMXN } from '@/lib/trade/fees';
import { liberar, rechazar } from '@/lib/trade/machine';
import { actualizarTrato, puntoPorId, useActor, useTrato, useUsuario } from '@/lib/trade/store';
import type { Rol } from '@/lib/trade/types';
import { QrEntrega } from './QrEntrega';

// Motivos del Rechazo en Sitio por Discrepancia (RF8, fuente/requerimientos.md).
const MOTIVOS = ['Artículo clonado', 'Defectos no informados', 'Acude un tercero desconocido'];
const ESCANEO_MS = 1500;

/** RF6 y RF8: entrega con QR de 30 s, o rechazo en sitio con devolución íntegra. Receta detail. */
export function EntregaVista() {
  const { id } = useParams<{ id: string }>();
  const como = useSearchParams().get('como');
  const actor = useActor();
  const rol: Rol = como === 'vendedor' || como === 'comprador' ? como : (actor ?? 'comprador');
  const router = useRouter();
  const enCliente = useEnCliente();
  const trato = useTrato(id);
  const vendedor = useUsuario(trato?.vendedorId ?? '');
  const comprador = useUsuario(trato?.compradorId ?? '');

  const [escaneando, setEscaneando] = useState(false);
  const [rechazando, setRechazando] = useState(false);
  const [motivo, setMotivo] = useState('');
  const [error, setError] = useState('');
  const escaneo = useRef<ReturnType<typeof setTimeout>>(undefined);

  const liberado = trato?.estado === 'liberado';
  useEffect(() => {
    if (enCliente && liberado) router.replace(`/t/${id}/comprobante`);
  }, [enCliente, liberado, id, router]);
  useEffect(() => () => clearTimeout(escaneo.current), []);

  function confirmarEntrega() {
    setError('');
    setEscaneando(true);
    // Escaneo simulado: nunca abre la cámara.
    escaneo.current = setTimeout(() => {
      try {
        actualizarTrato(id, (t) => liberar(t));
      } catch (e) {
        setEscaneando(false);
        setError(e instanceof Error ? e.message : 'No se pudo confirmar la entrega.');
      }
    }, ESCANEO_MS);
  }

  function confirmarRechazo() {
    if (!motivo) {
      setError('Elige el motivo del rechazo.');
      return;
    }
    try {
      actualizarTrato(id, (t) => rechazar(t, motivo));
      setError('');
    } catch (e) {
      setError(e instanceof Error ? e.message : 'No se pudo registrar el rechazo.');
    }
  }

  if (!enCliente || liberado) {
    return (
      <PageLayout recipe="flow">
        <p role="status" className="text-text-2">
          {liberado ? 'Entrega confirmada. Llevándote al comprobante…' : 'Cargando la entrega…'}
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

  const idChip = (
    <Chip size="sm">
      <span className="tabular">{trato.id}</span>
    </Chip>
  );

  if (trato.estado === 'devuelto') {
    return (
      <PageLayout recipe="detail" header={<PageHeader title="Rechazo en Sitio" meta={idChip} />}>
        <Surface className="flex flex-col gap-3">
          <p className="font-semibold text-bad">
            Devolución íntegra de {formatoMXN(trato.monto)} en proceso por la pasarela
          </p>
          <p className="text-text-2">
            Motivo: {trato.motivoRechazo}. {comprador.nombre.split(' ')[0]} recupera todo lo que pagó y{' '}
            {vendedor.nombre.split(' ')[0]} se queda con el artículo.
          </p>
        </Surface>
        <ButtonLink href={`/t/${trato.id}/comprobante`} variant="ghost" className="self-start">
          Ver comprobante
        </ButtonLink>
      </PageLayout>
    );
  }

  if (trato.estado !== 'custodia') {
    return (
      <PageLayout
        recipe="flow"
        header={
          <PageHeader
            title="Aún no hay pago en custodia"
            lead="La entrega empieza cuando el pago queda retenido por la pasarela."
          />
        }
      >
        <ButtonLink href={`/t/${trato.id}/custodia`} className="self-start">
          Ir a la custodia
        </ButtonLink>
      </PageLayout>
    );
  }

  const punto = puntoPorId(trato.puntoId);
  const neto = calcularComprobante(trato, vendedor.plan, '').neto;
  const otro = rol === 'vendedor' ? comprador : vendedor;

  const resumen = (
    <Surface className="flex flex-col gap-6">
      <div className="flex flex-col gap-1">
        <span className="text-sm text-text-2">Monto en custodia</span>
        <MoneyAmount value={trato.monto} size="lg" />
      </div>
      <p className="flex items-start gap-2 font-semibold text-ok">
        <LockKey weight="fill" aria-hidden="true" className="mt-1 size-5 shrink-0" />
        Fondos asegurados: retenidos en custodia por la pasarela
      </p>
      <dl className="grid gap-6 sm:grid-cols-2">
        <Stat
          label="Punto de encuentro"
          value={punto?.nombre ?? 'Sin punto'}
          hint={punto?.direccion}
          size="sm"
        />
        <Stat label="Horario" value={trato.horario ?? 'Por acordar'} size="sm" />
      </dl>
      <div className="flex flex-wrap items-center justify-between gap-3 border-t border-line pt-4">
        <span className="flex flex-col">
          <span className="text-sm text-text-2">{rol === 'vendedor' ? 'Compradora' : 'Vendedor'}</span>
          <span className="font-semibold">{otro.nombre}</span>
        </span>
        {otro.verificado ? <VerifiedBadge size="sm" /> : null}
      </div>
    </Surface>
  );

  if (rol === 'vendedor') {
    return (
      <PageLayout
        recipe="detail"
        header={
          <PageHeader
            title="Entrega en el punto"
            lead={`Muestra el código a ${comprador.nombre.split(' ')[0]}. Al escanearlo, recibes ${formatoMXN(neto)}.`}
            meta={idChip}
          />
        }
        aside={<QrEntrega tratoId={trato.id} />}
      >
        {resumen}
      </PageLayout>
    );
  }

  return (
    <PageLayout
      recipe="detail"
      header={
        <PageHeader
          title="Entrega en el punto"
          lead={`Revisa la ${trato.concepto.toLowerCase()} antes de escanear. Al confirmar, ${vendedor.nombre.split(' ')[0]} recibe el pago.`}
          meta={idChip}
        />
      }
      aside={
        <Surface className="flex flex-col gap-4">
          <div
            role={escaneando ? 'status' : undefined}
            className="flex aspect-square w-full items-center justify-center rounded-md border-2 border-dashed border-line-strong p-6 text-center text-text-2"
          >
            {escaneando
              ? `Escaneando el código de ${vendedor.nombre.split(' ')[0]}…`
              : 'Apunta al código QR de la otra persona.'}
          </div>
          <Button onClick={confirmarEntrega} disabled={escaneando}>
            Escanear / Confirmar Entrega
          </Button>
          <Button variant="ghost" size="sm" onClick={() => setRechazando(true)} disabled={escaneando}>
            Rechazo en Sitio por Discrepancia
          </Button>
          {rechazando ? (
            <fieldset className="flex flex-col gap-2 border-t border-line pt-4">
              <legend className="mb-1 text-sm font-semibold">¿Qué no coincide?</legend>
              {MOTIVOS.map((m) => (
                <label key={m} className="flex cursor-pointer items-center gap-3 text-sm">
                  <input
                    type="radio"
                    name="motivo"
                    value={m}
                    checked={motivo === m}
                    onChange={() => setMotivo(m)}
                    className="size-4 accent-current"
                  />
                  {m}
                </label>
              ))}
              <Button variant="ghost" size="sm" onClick={confirmarRechazo} className="mt-2">
                Confirmar rechazo
              </Button>
            </fieldset>
          ) : null}
          {error ? (
            <p role="alert" className="text-sm text-bad">
              {error}
            </p>
          ) : null}
        </Surface>
      }
    >
      {resumen}
    </PageLayout>
  );
}
