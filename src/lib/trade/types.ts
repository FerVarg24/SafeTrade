// Contrato del trato. Montos en pesos MXN con centavos (1200 = $1,200.00).

export type Rol = 'vendedor' | 'comprador';

export type EstadoTrato =
  | 'borrador'
  | 'verificado'
  | 'match'
  | 'punto'
  | 'custodia'
  | 'liberado'
  | 'devuelto';

export type Plan = 'comision' | 'plus';

export interface Coordenadas {
  lat: number;
  lng: number;
}

export interface Usuario {
  id: string;
  nombre: string;
  curp: string;
  foto: string;
  verificado: boolean;
  plan: Plan;
  alcaldia: string;
  ubicacion: Coordenadas;
}

export interface Trato {
  id: string;
  vendedorId: string;
  compradorId: string;
  concepto: string;
  monto: number;
  estado: EstadoTrato;
  confirmaciones: Record<Rol, boolean>;
  puntoId?: string;
  horario?: string;
  motivoRechazo?: string;
  /** ISO de cuándo entró a cada estado. */
  fechas: Partial<Record<EstadoTrato, string>>;
}

export type TipoPunto = 'plaza' | 'metro' | 'policia' | 'c5';

export interface PuntoSeguro {
  id: string;
  nombre: string;
  tipo: TipoPunto;
  coordenadas: Coordenadas;
  direccion: string;
  horario: string;
}

export interface Comprobante {
  tratoId: string;
  precio: number;
  comision: number;
  neto: number;
  fecha: string;
}
