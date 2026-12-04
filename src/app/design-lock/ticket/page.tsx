import { LockKey } from '@phosphor-icons/react/ssr';
import type { Metadata } from 'next';
import { QRCodeSVG } from 'qrcode.react';
import {
  Button,
  Chip,
  MoneyAmount,
  PageHeader,
  PageLayout,
  PASOS_TRATO,
  Stat,
  Surface,
  TradeLayout,
  VerifiedBadge,
} from '@/components/ui';
import { puntosSugeridos } from '@/lib/trade/routing';
import { DANIELA, GAEL, resumen } from '../muestra';

export const metadata: Metadata = { title: 'Custodia · Design lock · SafeTrade CDMX' };


export default function TicketLocked() {
  // El mismo punto que elige la pantalla del mapa.
  const punto = puntosSugeridos(GAEL.ubicacion, DANIELA.ubicacion, 1).puntos[0].punto;
  return (
    <TradeLayout resumen={resumen('custodia')} pasos={PASOS_TRATO('ST-20481')} actual={3}>
      <PageLayout
        recipe="detail"
        header={
          <PageHeader
            title="Pago Retenido en Custodia"
            meta={
              <Chip size="sm">
                <span className="tabular">ST-20481</span>
              </Chip>
            }
          />
        }
        aside={
          <Surface tone="paper" className="flex flex-col items-center gap-4 text-center">
            <span className="font-mono text-sm">Transacción Segura C2C</span>
            <QRCodeSVG
              value="safetrade:ST-20481:1"
              size={192}
              bgColor="transparent"
              fgColor="currentColor"
              level="M"
              title="Código QR del trato ST-20481"
              className="size-qr"
            />
            <span className="tabular font-mono text-sm">Se renueva en 0:30</span>
            <p className="text-sm">Escanea el código QR de la otra persona para liberar los fondos.</p>
          </Surface>
        }
      >
        <Surface className="flex flex-col gap-6">
          <div className="flex flex-col gap-1">
            <span className="text-sm text-text-2">Monto en custodia · el precio acordado, sin cargos adicionales</span>
            <MoneyAmount value={1200} size="lg" />
          </div>
          <p className="flex items-start gap-2 font-semibold text-ok">
            <LockKey weight="fill" aria-hidden="true" className="mt-1 size-5 shrink-0" />
            Fondos asegurados: retenidos en custodia por la pasarela
          </p>
          <dl className="grid gap-6 sm:grid-cols-2">
            <Stat label="Punto de encuentro" value={punto.nombre} hint={punto.direccion} size="sm" />
            <Stat label="Vendedor" value={GAEL.nombre} hint="Recibe el pago al confirmar la entrega" size="sm" />
          </dl>
          <div className="flex flex-wrap items-center justify-between gap-3 border-t border-line pt-4">
            <span className="flex flex-col">
              <span className="text-sm text-text-2">Compradora</span>
              <span className="font-semibold">{DANIELA.nombre}</span>
            </span>
            <VerifiedBadge size="sm" />
          </div>
        </Surface>
        <Button>Escanear / Confirmar Entrega</Button>
      </PageLayout>
    </TradeLayout>
  );
}
