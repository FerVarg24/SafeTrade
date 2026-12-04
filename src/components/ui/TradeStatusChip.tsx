import type { EstadoTrato } from '@/lib/trade/types';
import { Chip, type ChipTone } from './Chip';
import type { Size } from './cx';

const ESTADOS: Record<EstadoTrato, { texto: string; tono: ChipTone }> = {
  borrador: { texto: 'Enlace listo', tono: 'neutral' },
  verificado: { texto: 'Identidad verificada', tono: 'neutral' },
  match: { texto: 'Match completo', tono: 'brand' },
  punto: { texto: 'Punto confirmado', tono: 'brand' },
  custodia: { texto: 'Fondos asegurados', tono: 'ok' },
  liberado: { texto: 'Pago liberado', tono: 'ok' },
  devuelto: { texto: 'Devuelto', tono: 'bad' },
};

export function TradeStatusChip({ estado, size = 'md' }: { estado: EstadoTrato; size?: Size }) {
  const { texto, tono } = ESTADOS[estado];
  return (
    <Chip tone={tono} size={size}>
      {texto}
    </Chip>
  );
}
