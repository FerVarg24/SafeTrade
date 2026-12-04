// Datos de muestra de las pantallas fijas del design lock: no se conectan al store.
import type { ResumenTrato } from '@/components/ui';
import { TRATO_DEMO, USUARIOS } from '@/lib/trade/seed';
import type { EstadoTrato } from '@/lib/trade/types';

export const GAEL = USUARIOS[0];
export const DANIELA = USUARIOS[1];

export const resumen = (estado: EstadoTrato): ResumenTrato => ({
  id: TRATO_DEMO.id,
  concepto: TRATO_DEMO.concepto,
  monto: TRATO_DEMO.monto,
  estado,
});
