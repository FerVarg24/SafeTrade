import { MapPin, PoliceCar, ShieldCheck, Train, Storefront } from '@phosphor-icons/react/ssr';
import type { Metadata } from 'next';
import { Button, Chip, cx, PageHeader, PageLayout, PASOS_TRATO, TradeLayout } from '@/components/ui';
import { puntosSugeridos } from '@/lib/trade/routing';
import type { TipoPunto } from '@/lib/trade/types';
import { DANIELA, GAEL, resumen } from '../muestra';
import { MapaCliente } from './MapaCliente';

export const metadata: Metadata = { title: 'Punto seguro · Design lock · SafeTrade CDMX' };

const TIPO: Record<TipoPunto, { texto: string; Icono: typeof MapPin }> = {
  metro: { texto: 'Metro en superficie', Icono: Train },
  plaza: { texto: 'Plaza comercial', Icono: Storefront },
  policia: { texto: 'Módulo de policía', Icono: PoliceCar },
  c5: { texto: 'Zona C5', Icono: ShieldCheck },
};

const km = (n: number) => `${n.toFixed(1)} km`;

export default function MapaLocked() {
  const { puntos } = puntosSugeridos(GAEL.ubicacion, DANIELA.ubicacion, 3);
  const elegido = puntos[0];
  return (
    <TradeLayout resumen={resumen('match')} pasos={PASOS_TRATO('ST-20481')} actual={2}>
      <PageLayout
        recipe="map"
        header={
          <PageHeader
            size="sm"
            title="Puntos Intermedios"
            lead="Vigilados y a medio camino entre Coyoacán y Tláhuac."
          />
        }
        aside={
          <>
            <ol className="flex flex-col gap-2">
              {puntos.map((s) => {
                const { texto, Icono } = TIPO[s.punto.tipo];
                const on = s.punto.id === elegido.punto.id;
                return (
                  <li
                    key={s.punto.id}
                    className={cx(
                      'flex gap-3 rounded-md border p-3',
                      on ? 'border-accent bg-surface-2' : 'border-line',
                    )}
                  >
                    <Icono aria-hidden="true" className="mt-1 size-5 shrink-0 text-text-2" />
                    <div className="flex min-w-0 flex-col gap-1">
                      <span className="font-semibold">{s.punto.nombre}</span>
                      <span className="text-sm text-text-2">{s.punto.direccion}</span>
                      <span className="tabular font-mono text-xs text-text-2">
                        Gael {km(s.distanciaAKm)} · Daniela {km(s.distanciaBKm)}
                      </span>
                      <span>
                        <Chip size="sm">{texto}</Chip>
                      </span>
                    </div>
                  </li>
                );
              })}
            </ol>
            <div className="flex flex-col gap-2">
              <Button>Confirmar Punto de Encuentro</Button>
              <div className="grid grid-cols-2 gap-2">
                <Button variant="ghost" size="sm">
                  Iniciar ruta segura
                </Button>
                <Button variant="ghost" size="sm">
                  Ver plazas y comisarías
                </Button>
              </div>
            </div>
          </>
        }
      >
        <MapaCliente
          a={{ nombre: 'Daniela', ubicacion: DANIELA.ubicacion }}
          b={{ nombre: 'Gael', ubicacion: GAEL.ubicacion }}
          candidatos={puntos.map((s) => s.punto)}
          elegidoId={elegido.punto.id}
        />
      </PageLayout>
    </TradeLayout>
  );
}
