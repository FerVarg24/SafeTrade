'use client';

import { ArrowCounterClockwise, ArrowSquareOut } from '@phosphor-icons/react';
import { useRouter } from 'next/navigation';
import { useState } from 'react';
import { Button, PageHeader, PageLayout, Surface } from '@/components/ui';
import { TRATO_DEMO } from '@/lib/trade/seed';
import { actualizarUsuario, guardarTrato, reiniciarDemo } from '@/lib/trade/store';
import type { EstadoTrato, Rol, Trato } from '@/lib/trade/types';

const ID = TRATO_DEMO.id;
const ORDEN: EstadoTrato[] = ['borrador', 'verificado', 'match', 'punto', 'custodia'];

/** Deja el trato de la demo justo en `estado`, con todo lo que los pasos anteriores habrían guardado. */
function prepararTrato(estado: EstadoTrato) {
  const hasta = estado === 'liberado' || estado === 'devuelto' ? ORDEN.length : ORDEN.indexOf(estado) + 1;
  const fechas: Trato['fechas'] = {};
  ORDEN.slice(0, hasta).forEach((e, i) => (fechas[e] = `2026-12-03T17:${String(30 + i * 5).padStart(2, '0')}:00.000Z`));
  if (estado === 'liberado' || estado === 'devuelto') fechas[estado] = '2026-12-03T18:30:00.000Z';
  const pasado = (e: EstadoTrato) => hasta > ORDEN.indexOf(e);
  guardarTrato({
    ...TRATO_DEMO,
    estado,
    fechas,
    confirmaciones: { vendedor: pasado('match'), comprador: pasado('match') },
    ...(pasado('punto') ? { puntoId: 'metro-calle-11', horario: 'Hoy · 17:00 a 17:30' } : {}),
    ...(estado === 'devuelto' ? { motivoRechazo: 'El producto no coincide con la publicación.' } : {}),
  });
  actualizarUsuario('daniela', { verificado: estado !== 'borrador' });
}

type Atajo = { titulo: string; detalle: string; estado?: EstadoTrato; ruta: string; como?: Rol };

const ATAJOS: Atajo[] = [
  { titulo: 'Crear trato y enlace', detalle: 'Gael · RF1', ruta: '/vender' },
  { titulo: 'Validar identidad', detalle: 'Daniela · RF2', estado: 'borrador', ruta: `/verificar?t=${ID}` },
  { titulo: 'Sala de Match', detalle: 'Daniela · RF3', estado: 'verificado', ruta: `/t/${ID}/match`, como: 'comprador' },
  { titulo: 'Punto seguro en el mapa', detalle: 'Daniela · RF4 · el wow', estado: 'match', ruta: `/t/${ID}/punto`, como: 'comprador' },
  { titulo: 'Pago en custodia', detalle: 'Daniela · RF5', estado: 'punto', ruta: `/t/${ID}/custodia`, como: 'comprador' },
  { titulo: 'Entrega con QR', detalle: 'Daniela · RF6', estado: 'custodia', ruta: `/t/${ID}/entrega`, como: 'comprador' },
  { titulo: 'Rechazo en sitio', detalle: 'Daniela · RF8 · ruta alterna', estado: 'custodia', ruta: `/t/${ID}/entrega`, como: 'comprador' },
  { titulo: 'Comprobante de venta', detalle: 'Gael · RF7', estado: 'liberado', ruta: `/t/${ID}/comprobante`, como: 'vendedor' },
  { titulo: 'Comprobante de devolución', detalle: 'Daniela · RF8', estado: 'devuelto', ruta: `/t/${ID}/comprobante`, como: 'comprador' },
  { titulo: 'Historial', detalle: 'Gael · RF9', ruta: '/historial?como=vendedor' },
  { titulo: 'Perfil y SafeTrade Plus', detalle: 'Gael · RF10', ruta: '/perfil' },
];

const conRol = (ruta: string, como?: Rol) => (como ? `${ruta}${ruta.includes('?') ? '&' : '?'}como=${como}` : ruta);

/** Página del presentador (fuera de la navegación): reiniciar la demo y saltar a cada paso del pitch. */
export function Presentador() {
  const router = useRouter();
  const [aviso, setAviso] = useState('');

  function reiniciar() {
    reiniciarDemo();
    setAviso(`Demo reiniciada: el trato ${ID} vuelve a "Enlace listo" y Daniela sin verificar.`);
  }

  function abrir(atajo: Atajo) {
    if (atajo.estado) prepararTrato(atajo.estado);
    router.push(conRol(atajo.ruta, atajo.como));
  }

  return (
    <PageLayout
      recipe="list"
      header={<PageHeader title="Presentador" lead="Atajos para el pitch. Esta página no aparece en el menú." />}
    >
      <Surface className="flex flex-col gap-4">
        <div className="flex flex-wrap items-center gap-3">
          <Button onClick={reiniciar}>
            <ArrowCounterClockwise aria-hidden="true" className="size-5" />
            Reiniciar demo
          </Button>
          <Button variant="secondary" onClick={() => window.open(`/t/${ID}?como=vendedor`, '_blank')}>
            Abrir como Gael
            <ArrowSquareOut aria-hidden="true" className="size-4" />
          </Button>
          <Button variant="secondary" onClick={() => window.open(`/t/${ID}?como=comprador`, '_blank')}>
            Abrir como Daniela
            <ArrowSquareOut aria-hidden="true" className="size-4" />
          </Button>
        </div>
        <p role="status" className="text-sm text-text-2">
          {aviso || 'Reinicia antes de empezar: deja el trato de la sudadera listo para compartir.'}
        </p>
      </Surface>
      <ol aria-label="Pasos de la demo" className="flex flex-col divide-y divide-line border-y border-line">
        {ATAJOS.map((a, i) => (
          <li key={a.titulo} className="flex items-center justify-between gap-4 py-3">
            <span className="flex items-center gap-3">
              <span className="tabular w-6 font-mono text-sm text-text-2">{i + 1}</span>
              <span className="flex flex-col">
                <span className="font-semibold">{a.titulo}</span>
                <span className="text-sm text-text-2">{a.detalle}</span>
              </span>
            </span>
            <Button variant="ghost" size="sm" onClick={() => abrir(a)} aria-label={`Ir a ${a.titulo}`}>
              Ir
            </Button>
          </li>
        ))}
      </ol>
    </PageLayout>
  );
}
