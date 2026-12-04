import { PoliceCar, ShieldCheck, Storefront, Train, type Icon } from '@phosphor-icons/react';
import type { TipoPunto } from '@/lib/trade/types';

export const TIPO_PUNTO: Record<TipoPunto, { texto: string; Icono: Icon }> = {
  metro: { texto: 'Metro en superficie', Icono: Train },
  plaza: { texto: 'Plaza comercial', Icono: Storefront },
  policia: { texto: 'Módulo de policía', Icono: PoliceCar },
  c5: { texto: 'Zona C5', Icono: ShieldCheck },
};

export const km = (n: number) => `${n.toFixed(1)} km`;
