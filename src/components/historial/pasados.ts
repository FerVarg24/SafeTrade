// Tratos anteriores de la demo (escritos a mano): Daniela ya le había comprado a Gael.
// Se agregan al store la primera vez que se abre la bitácora para que nunca esté vacía en el pitch.
import type { Trato } from '@/lib/trade/types';

const trato = (
  id: string,
  concepto: string,
  monto: number,
  dia: string,
  final: 'liberado' | 'devuelto',
  puntoId: string,
  motivoRechazo?: string,
): Trato => ({
  id,
  vendedorId: 'gael',
  compradorId: 'daniela',
  concepto,
  monto,
  estado: final,
  confirmaciones: { vendedor: true, comprador: true },
  puntoId,
  horario: 'Tarde · 18:00 a 18:30',
  motivoRechazo,
  fechas: {
    borrador: `${dia}T17:00:00.000Z`,
    verificado: `${dia}T17:05:00.000Z`,
    match: `${dia}T17:10:00.000Z`,
    punto: `${dia}T17:15:00.000Z`,
    custodia: `${dia}T17:20:00.000Z`,
    [final]: `${dia}T23:40:00.000Z`,
  },
});

export const TRATOS_PASADOS: Trato[] = [
  trato('ST-17734', 'Playera estampada Ajolote', 450, '2026-11-08', 'liberado', 'metro-culhuacan'),
  trato('ST-18210', 'Sudadera bordada Xochimilco', 980, '2026-11-14', 'liberado', 'plaza-estrella'),
  trato('ST-18862', 'Gorra estampada Metro Línea 12', 520, '2026-11-21', 'devuelto', 'metro-calle-11', 'La talla no coincidía con la publicación.'),
  trato('ST-19347', 'Playera estampada Tláhuac', 500, '2026-11-26', 'liberado', 'metro-olivos'),
  trato('ST-19915', 'Chamarra estampada edición CDMX', 1450, '2026-11-30', 'liberado', 'plaza-galerias-coapa'),
];
