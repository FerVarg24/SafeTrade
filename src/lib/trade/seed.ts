// Datos de la demo. Personas y CURP son ficticias.
// Coordenadas y nombres de los puntos: OpenStreetMap (Nominatim), consultados el 2026-12-03.
// Sin verificar: horarios de plazas y módulos (referenciales) y que cada estación sea elevada o en superficie
// (OSM da coordenadas y dirección, no ese dato).
// La cobertura C5 se simula (IDEA.md §7).
import type { PuntoSeguro, Trato, Usuario } from './types';

const METRO = 'L-V 5:00-24:00 · S 6:00-24:00 · D 7:00-24:00';
const PLAZA = '11:00-21:00 (referencial)';

export const USUARIOS: Usuario[] = [
  {
    id: 'gael',
    nombre: 'Gael Arizmendi',
    curp: 'AIGG060315HDFRLLA4',
    foto: '',
    verificado: true,
    plan: 'comision',
    alcaldia: 'Tláhuac',
    ubicacion: { lat: 19.2829, lng: -99.0152 },
  },
  {
    id: 'daniela',
    nombre: 'Daniela Ramírez Ortega',
    curp: 'RAOD040822MDFMRNA9',
    foto: '',
    verificado: false,
    plan: 'comision',
    alcaldia: 'Coyoacán',
    ubicacion: { lat: 19.3494, lng: -99.163 },
  },
];

export const TRATO_DEMO: Trato = {
  id: 'ST-20481',
  vendedorId: 'gael',
  compradorId: 'daniela',
  concepto: 'Sudadera estampada edición Metro CDMX',
  monto: 1200,
  estado: 'borrador',
  confirmaciones: { vendedor: false, comprador: false },
  fechas: { borrador: '2026-12-03T17:30:00.000Z' },
};

export const PUNTOS_SEGUROS: PuntoSeguro[] = [
  {
    id: 'metro-olivos',
    nombre: 'Metro Olivos (Línea 12)',
    tipo: 'metro',
    coordenadas: { lat: 19.30428, lng: -99.05946 },
    direccion: 'Av. Tláhuac, Col. Santiago Centro, Tláhuac',
    horario: METRO,
  },
  {
    id: 'metro-periferico-oriente',
    nombre: 'Metro Periférico Oriente (Línea 12)',
    tipo: 'metro',
    coordenadas: { lat: 19.31773, lng: -99.07463 },
    direccion: 'Av. Tláhuac, Col. Cerro de la Estrella, Iztapalapa',
    horario: METRO,
  },
  {
    id: 'metro-calle-11',
    nombre: 'Metro Calle 11 (Línea 12)',
    tipo: 'metro',
    coordenadas: { lat: 19.32051, lng: -99.08589 },
    direccion: 'Av. Tláhuac, Col. Granjas Estrella, Iztapalapa',
    horario: METRO,
  },
  {
    id: 'metro-san-andres-tomatlan',
    nombre: 'Metro San Andrés Tomatlán (Línea 12)',
    tipo: 'metro',
    coordenadas: { lat: 19.32831, lng: -99.10398 },
    direccion: 'Av. Tláhuac, Col. Estrella de Culhuacán, Iztapalapa',
    horario: METRO,
  },
  {
    id: 'metro-culhuacan',
    nombre: 'Metro Culhuacán (Línea 12)',
    tipo: 'metro',
    coordenadas: { lat: 19.33691, lng: -99.10894 },
    direccion: 'Av. Tláhuac, U. H. San Antonio Culhuacán, Iztapalapa',
    horario: METRO,
  },
  {
    id: 'metro-tasquena',
    nombre: 'Metro Tasqueña (Línea 2)',
    tipo: 'metro',
    coordenadas: { lat: 19.34376, lng: -99.13966 },
    direccion: 'Calz. de Tlalpan y Calz. Taxqueña, Col. Campestre Churubusco, Coyoacán',
    horario: METRO,
  },
  {
    id: 'plaza-estrella',
    nombre: 'Plaza Estrella',
    tipo: 'plaza',
    coordenadas: { lat: 19.32077, lng: -99.08483 },
    direccion: 'Av. 11, Col. San Juan Xalpa, Iztapalapa',
    horario: PLAZA,
  },
  {
    id: 'plaza-portal-lomas-estrella',
    nombre: 'Plaza Portal Lomas Estrella',
    tipo: 'plaza',
    coordenadas: { lat: 19.32084, lng: -99.09439 },
    direccion: 'Calle Morelos, Col. Lomas Estrella 2a. Sección, Iztapalapa',
    horario: PLAZA,
  },
  {
    id: 'plaza-galerias-coapa',
    nombre: 'Galerías Coapa',
    tipo: 'plaza',
    coordenadas: { lat: 19.30278, lng: -99.12361 },
    direccion: 'Calz. de los Tenorios, Col. Gabriel Ramos Millán, Tlalpan',
    horario: PLAZA,
  },
  {
    id: 'policia-coy-3',
    nombre: 'Coordinación Territorial COY-3',
    tipo: 'policia',
    coordenadas: { lat: 19.33398, lng: -99.11359 },
    direccion: 'Av. de los Apaches, Col. INFONAVIT Culhuacán Zona 1, Coyoacán',
    horario: '24 horas (referencial)',
  },
  {
    id: 'policia-modulo-churubusco',
    nombre: 'Módulo de Seguridad y Participación Ciudadana Churubusco',
    tipo: 'policia',
    coordenadas: { lat: 19.35055, lng: -99.14617 },
    direccion: 'Calle Héroes del 47, Col. San Diego Churubusco, Coyoacán',
    horario: '24 horas (referencial)',
  },
  {
    id: 'c5-jardin-hidalgo',
    nombre: 'Jardín Hidalgo, Centro de Coyoacán',
    tipo: 'c5',
    coordenadas: { lat: 19.34942, lng: -99.16299 },
    direccion: 'Plaza Hidalgo, Col. Del Carmen, Coyoacán',
    horario: 'Espacio público abierto',
  },
];
