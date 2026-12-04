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
  TradeStatusChip,
  VerifiedBadge,
} from '@/components/ui';
import { PUNTOS_SEGUROS } from '@/lib/trade/seed';
import { DANIELA, GAEL, resumen } from '../muestra';

export const metadata: Metadata = { title: 'Custodia · Design lock · SafeTrade CDMX' };

const punto = PUNTOS_SEGUROS.find((p) => p.id === 'metro-culhuacan') ?? PUNTOS_SEGUROS[0];

export default function TicketLocked() {
  return (
    <TradeLayout resumen={resumen('custodia')} pasos={PASOS_TRATO('ST-20481')} actual={3}>
      <PageLayout
        recipe="detail"
        header={
          <PageHeader
            title="Pago Retenido en Custodia"
            meta={
              <>
                <Chip size="sm">
                  <span className="tabular">ST-20481</span>
                </Chip>
                <TradeStatusChip estado="custodia" size="sm" />
              </>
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
          <div className="flex items-start gap-3 rounded-sm bg-ok p-4 text-ok-ink">
            <LockKey weight="fill" aria-hidden="true" className="mt-1 size-5 shrink-0" />
            <p className="font-semibold">Fondos asegurados: retenidos en custodia por la pasarela</p>
          </div>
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
