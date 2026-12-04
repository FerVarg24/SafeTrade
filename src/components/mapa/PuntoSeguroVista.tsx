'use client';

import { useParams, useRouter } from 'next/navigation';
import { useEffect, useMemo, useRef, useState } from 'react';
import { Button, ButtonLink, Chip, cx, PageHeader, PageLayout } from '@/components/ui';
import { useEnCliente } from '@/components/vender/cliente';
import { confirmarPunto } from '@/lib/trade/machine';
import { puntosSugeridos } from '@/lib/trade/routing';
import { PUNTOS_SEGUROS } from '@/lib/trade/seed';
import { actualizarTrato, useActor, useTrato, useUsuario } from '@/lib/trade/store';
import type { EstadoTrato } from '@/lib/trade/types';
import { Mapa } from './Mapa';
import { km, TIPO_PUNTO } from './tipos';

const SUGERIDOS = 3;
const HORARIOS = ['Hoy · 17:00 a 17:30', 'Hoy · 19:00 a 19:30', 'Mañana · 12:00 a 12:30', 'Mañana · 18:00 a 18:30'];
const SOLO_PLAZAS_Y_POLICIA = new Set(['plaza', 'policia']);

// Si el trato ya pasó este paso, cada pestaña sigue al paso en que va (así se mueven las dos a la vez).
const DESPUES: Partial<Record<EstadoTrato, string>> = {
  punto: 'custodia',
  custodia: 'custodia',
  liberado: 'comprobante',
  devuelto: 'comprobante',
};

/** RF4: punto de encuentro seguro entre las dos partes (receta map + panel, copia de /design-lock/mapa). */
export function PuntoSeguroVista() {
  const { id } = useParams<{ id: string }>();
  const router = useRouter();
  useActor();
  const enCliente = useEnCliente();
  const trato = useTrato(id);
  const vendedor = useUsuario(trato?.vendedorId ?? '');
  const comprador = useUsuario(trato?.compradorId ?? '');

  const [soloPlazas, setSoloPlazas] = useState(false);
  const [elegidoId, setElegidoId] = useState<string | null>(null);
  const [horario, setHorario] = useState(HORARIOS[0]);
  const [ruta, setRuta] = useState(false);
  const [sinTeselas, setSinTeselas] = useState(false);
  const [error, setError] = useState('');
  const mapa = useRef<HTMLDivElement>(null);

  function iniciarRuta() {
    setRuta(true);
    // A 390 el mapa queda arriba del panel: subimos para que la ruta se vea al dibujarse.
    if (window.matchMedia('(max-width: 767px)').matches) {
      const quieto = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      mapa.current?.scrollIntoView({ block: 'center', behavior: quieto ? 'auto' : 'smooth' });
    }
  }

  const todos = useMemo(
    () =>
      vendedor && comprador
        ? puntosSugeridos(vendedor.ubicacion, comprador.ubicacion, PUNTOS_SEGUROS.length).puntos
        : [],
    [vendedor, comprador],
  );
  const visibles = (soloPlazas ? todos.filter((s) => SOLO_PLAZAS_Y_POLICIA.has(s.punto.tipo)) : todos).slice(0, SUGERIDOS);
  const elegido = visibles.find((s) => s.punto.id === elegidoId) ?? visibles[0];

  const siguiente = trato ? DESPUES[trato.estado] : undefined;
  useEffect(() => {
    if (enCliente && siguiente) router.replace(`/t/${id}/${siguiente}`);
  }, [enCliente, siguiente, id, router]);

  function confirmar() {
    if (!elegido) return;
    try {
      actualizarTrato(id, (t) => confirmarPunto(t, elegido.punto.id, horario));
      router.push(`/t/${id}/custodia`);
    } catch (e) {
      setError(e instanceof Error ? e.message : 'No se pudo confirmar el punto. Intenta de nuevo.');
    }
  }

  if (!enCliente || siguiente) {
    return (
      <PageLayout recipe="flow">
        <p role="status" className="text-text-2">
          {siguiente ? 'Punto confirmado. Llevándote a la custodia…' : 'Cargando el mapa del trato…'}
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

  if (trato.estado !== 'match') {
    return (
      <PageLayout
        recipe="flow"
        header={
          <PageHeader
            title="Primero, el Match"
            lead="El punto de encuentro se elige cuando los dos ya confirmaron el trato en la Sala de Match."
          />
        }
      >
        <ButtonLink href={`/t/${id}/match`} className="self-start">
          Ir a la Sala de Match
        </ButtonLink>
      </PageLayout>
    );
  }

  const a = { nombre: vendedor.nombre.split(' ')[0], ubicacion: vendedor.ubicacion };
  const b = { nombre: comprador.nombre.split(' ')[0], ubicacion: comprador.ubicacion };

  return (
    <PageLayout
      recipe="map"
      header={
        <PageHeader
          size="sm"
          title="Puntos Intermedios"
          lead={`Vigilados y a medio camino entre ${comprador.alcaldia} y ${vendedor.alcaldia}.`}
        />
      }
      aside={
        <>
          {sinTeselas ? (
            <p role="status" className="text-sm text-warn">
              No se pudo cargar el mapa. Elige el punto en esta lista: cada uno trae su dirección.
            </p>
          ) : null}
          <ol aria-label="Puntos sugeridos" className="flex flex-col gap-2">
            {visibles.map((s) => {
              const { texto, Icono } = TIPO_PUNTO[s.punto.tipo];
              const on = s.punto.id === elegido?.punto.id;
              return (
                <li key={s.punto.id}>
                  <button
                    type="button"
                    aria-pressed={on}
                    onClick={() => setElegidoId(s.punto.id)}
                    className={cx(
                      'flex w-full gap-3 rounded-md border p-3 text-left',
                      on ? 'border-accent bg-surface-2' : 'border-line hover:border-line-strong',
                    )}
                  >
                    <Icono aria-hidden="true" className="mt-1 size-5 shrink-0 text-text-2" />
                    <span className="flex min-w-0 flex-col gap-1">
                      <span className="font-semibold">{s.punto.nombre}</span>
                      <span className="text-sm text-text-2">{s.punto.direccion}</span>
                      <span className="tabular font-mono text-xs text-text-2">
                        {a.nombre} {km(s.distanciaAKm)} · {b.nombre} {km(s.distanciaBKm)}
                      </span>
                      <span>
                        <Chip size="sm">{texto}</Chip>
                      </span>
                    </span>
                  </button>
                </li>
              );
            })}
          </ol>
          <div className="flex flex-col gap-1">
            <label htmlFor="horario" className="text-sm font-semibold">
              Horario
            </label>
            <select
              id="horario"
              value={horario}
              onChange={(e) => setHorario(e.target.value)}
              className="h-10 w-full rounded-sm border border-line-strong bg-bg px-3 text-sm text-text hover:border-text-2"
            >
              {HORARIOS.map((h) => (
                <option key={h} value={h}>
                  {h}
                </option>
              ))}
            </select>
          </div>
          <div className="flex flex-col gap-2">
            <Button onClick={confirmar} disabled={!elegido}>
              Confirmar Punto de Encuentro
            </Button>
            {error ? (
              <p role="alert" className="text-sm text-bad">
                {error}
              </p>
            ) : null}
            <div className="grid grid-cols-2 gap-2">
              <Button variant="ghost" size="sm" aria-pressed={ruta} onClick={iniciarRuta}>
                Iniciar ruta segura
              </Button>
              <Button variant="ghost" size="sm" aria-pressed={soloPlazas} onClick={() => setSoloPlazas((v) => !v)}>
                Ver plazas y comisarías
              </Button>
            </div>
          </div>
        </>
      }
    >
      <div ref={mapa} className="size-full">
        <Mapa
          a={a}
          b={b}
          sugerencias={visibles}
          elegidoId={elegido?.punto.id ?? ''}
          ruta={ruta}
          onElegir={setElegidoId}
          onTeselasFallaron={() => setSinTeselas(true)}
        />
      </div>
    </PageLayout>
  );
}
