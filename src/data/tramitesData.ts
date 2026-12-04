/**
 * @license SPDX-License-Identifier: Apache-2.0
 *
 * Base de datos estructurada de trámites de Bolivia.
 *
 * Este archivo es la fuente única de verdad para el MVP web de
 * /app-tramites-bolivia y para la futura app móvil (PWA / React Native).
 * Comparte la misma estructura de datos para que el verificador web y la
 * app nativa usen exactamente los mismos requisitos, costos y enlaces
 * oficiales.
 *
 * Los datos son informativos y no representan a entidades estatales de
 * Bolivia (ver descargo en /terminos).
 */

export interface Requisito {
  id: string;
  nombre: string;
  obligatorio: boolean;
  costoBs: number;
  dondeObtener: string;
  nota?: string;
}

export interface EnlaceOficial {
  nombre: string;
  url: string;
}

export interface TramiteItem {
  id: string;
  slugGuia: string;
  titulo: string;
  institucion: 'SEGIP' | 'SERECÍ' | 'DIGEMIG' | 'Salud' | 'SEPREC';
  costoTotalBs: number;
  tiempoEstimado: string;
  vigenciaAnios?: number;
  requisitos: Requisito[];
  enlacesOficiales: EnlaceOficial[];
}

/**
 * Seis trámites principales con guía activa en /guias/*.
 * Los costos y tiempos son referenciales de 2026 y deben confirmarse en
 * la página oficial de cada institución.
 */
export const TRAMITES: TramiteItem[] = [
  {
    id: 'renovacion-licencia-conducir',
    slugGuia: 'guia-renovacion-licencia-conducir-bolivia-2026',
    titulo: 'Renovación de Licencia de Conducir',
    institucion: 'SEGIP',
    costoTotalBs: 150,
    tiempoEstimado: '1 a 3 días hábiles',
    vigenciaAnios: 5,
    requisitos: [
      { id: 'req-1-1', nombre: 'Cédula de Identidad vigente', obligatorio: true, costoBs: 0, dondeObtener: 'SEGIP / Oficina Civil' },
      { id: 'req-1-2', nombre: 'Licencia de conducir anterior (si aplica)', obligatorio: true, costoBs: 0, dondeObtener: 'SEGIP' },
      { id: 'req-1-3', nombre: 'Certificado médico y psicológico', obligatorio: true, costoBs: 80, dondeObtener: 'Centro médico autorizado por SEGIP', nota: 'Costo referencial; varía por centro.' },
      { id: 'req-1-4', nombre: 'Foto reciente (tamaño carné)', obligatorio: false, costoBs: 15, dondeObtener: 'Fotógrafo o estudio' },
      { id: 'req-1-5', nombre: 'Pago de derechos de renovación', obligatorio: true, costoBs: 150, dondeObtener: 'SEGIP / Banco o punto de pago', nota: 'Bs 80 a Bs 225 según categoría (P, M, A, T, B, C).' },
    ],
    enlacesOficiales: [
      { nombre: 'SEGIP — Trámites de conducir', url: 'https://www.segip.gob.bo/' },
    ],
  },
  {
    id: 'duplicado-cedula-identidad',
    slugGuia: 'guia-duplicado-cedula-identidad-bolivia-2026',
    titulo: 'Duplicado de Cédula de Identidad',
    institucion: 'SEGIP',
    costoTotalBs: 17,
    tiempoEstimado: '1 a 3 días hábiles',
    vigenciaAnios: 10,
    requisitos: [
      { id: 'req-2-1', nombre: 'Denuncia de pérdida o robo (si aplica)', obligatorio: false, costoBs: 0, dondeObtener: 'Policía Boliviana / Fiscalía', nota: 'Solo si la cédula fue robada o extraviada.' },
      { id: 'req-2-2', nombre: 'Partida de nacimiento o certificado de matrimonio', obligatorio: true, costoBs: 0, dondeObtener: 'SERECÍ' },
      { id: 'req-2-3', nombre: 'Fotos recientes (tamaño carné)', obligatorio: true, costoBs: 15, dondeObtener: 'Fotógrafo o estudio' },
      { id: 'req-2-4', nombre: 'Pago de derechos de duplicado', obligatorio: true, costoBs: 17, dondeObtener: 'SEGIP / Banco o punto de pago', nota: 'Bs 17 único para duplicado.' },
    ],
    enlacesOficiales: [
      { nombre: 'SEGIP — Cédula de Identidad', url: 'https://www.segip.gob.bo/' },
    ],
  },
  {
    id: 'pasaporte-menor-edad',
    slugGuia: 'guia-pasaporte-menor-edad-bolivia-2026',
    titulo: 'Pasaporte para Menores de Edad',
    institucion: 'DIGEMIG',
    costoTotalBs: 220,
    tiempoEstimado: '3 a 7 días hábiles',
    vigenciaAnios: 5,
    requisitos: [
      { id: 'req-3-1', nombre: 'Cédula de Identidad del menor (si tiene)', obligatorio: false, costoBs: 0, dondeObtener: 'SEGIP' },
      { id: 'req-3-2', nombre: 'Partida de nacimiento del menor', obligatorio: true, costoBs: 0, dondeObtener: 'SERECÍ' },
      { id: 'req-3-3', nombre: 'Cédula de Identidad de ambos padres', obligatorio: true, costoBs: 0, dondeObtener: 'SEGIP' },
      { id: 'req-3-4', nombre: 'Autorización notarial de ambos padres', obligatorio: true, costoBs: 60, dondeObtener: 'Escribano público / Notaría', nota: 'Obligatoria si uno de los padres no acompaña al trámite.' },
      { id: 'req-3-5', nombre: 'Pago de derechos de pasaporte', obligatorio: true, costoBs: 220, dondeObtener: 'DIGEMIG / Banco o punto de pago', nota: 'Costo referencial para menores de edad.' },
      { id: 'req-3-6', nombre: 'Foto reciente (tamaño pasaporte)', obligatorio: true, costoBs: 20, dondeObtener: 'Fotógrafo o estudio' },
    ],
    enlacesOficiales: [
      { nombre: 'DIGEMIG — Pasaportes', url: 'https://www.migracion.gob.bo/' },
    ],
  },
  {
    id: 'certificado-matrimonio',
    slugGuia: 'guia-certificado-matrimonio-segip-bolivia-2026',
    titulo: 'Certificado de Matrimonio',
    institucion: 'SERECÍ',
    costoTotalBs: 34,
    tiempoEstimado: '5 minutos (oficina) / 1 a 2 días (en línea)',
    vigenciaAnios: undefined,
    requisitos: [
      { id: 'req-4-1', nombre: 'Cédula de Identidad del solicitante', obligatorio: true, costoBs: 0, dondeObtener: 'SEGIP' },
      { id: 'req-4-2', nombre: 'Datos del acta de matrimonio (fecha y libro)', obligatorio: true, costoBs: 0, dondeObtener: 'SERECÍ / Oficina Civil' },
      { id: 'req-4-3', nombre: 'Pago de derechos del certificado', obligatorio: true, costoBs: 34, dondeObtener: 'SERECÍ / Banco o punto de pago', nota: 'Bs 34 por duplicado o primera emisión.' },
    ],
    enlacesOficiales: [
      { nombre: 'SERECÍ — Registro Civil', url: 'https://www.sereci.gob.bo/' },
    ],
  },
  {
    id: 'carnet-vacunacion-covid',
    slugGuia: 'guia-carnet-vacunacion-covid-bolivia-2026',
    titulo: 'Carnet de Vacunación COVID-19',
    institucion: 'Salud',
    costoTotalBs: 0,
    tiempoEstimado: 'Inmediato (en línea) o 1 día (oficina)',
    vigenciaAnios: undefined,
    requisitos: [
      { id: 'req-5-1', nombre: 'Cédula de Identidad', obligatorio: true, costoBs: 0, dondeObtener: 'SEGIP' },
      { id: 'req-5-2', nombre: 'Número de dosis aplicadas y fechas', obligatorio: true, costoBs: 0, dondeObtener: 'Centro de vacunación o carnet físico', nota: 'Si no tienes el carnet físico, consulta en el centro donde te vacunaste.' },
      { id: 'req-5-3', nombre: 'Solicitud de carnet digital', obligatorio: false, costoBs: 0, dondeObtener: 'Ministerio de Salud y Deportes (portal en línea)' },
    ],
    enlacesOficiales: [
      { nombre: 'Ministerio de Salud y Deportes', url: 'https://www.minsalud.gob.bo/' },
    ],
  },
  {
    id: 'registro-empresa-seprec',
    slugGuia: 'guia-registro-empresa-seprec-bolivia-2026',
    titulo: 'Registro de Empresa (SEPREC)',
    institucion: 'SEPREC',
    costoTotalBs: 280,
    tiempoEstimado: '3 a 7 días hábiles',
    vigenciaAnios: undefined,
    requisitos: [
      { id: 'req-6-1', nombre: 'Cédula de Identidad del representante legal', obligatorio: true, costoBs: 0, dondeObtener: 'SEGIP' },
      { id: 'req-6-2', nombre: 'Escritura de constitución o acta fundacional', obligatorio: true, costoBs: 150, dondeObtener: 'Escribano público', nota: 'Costo referencial por honorarios del escribano.' },
      { id: 'req-6-3', nombre: 'Solicitud de matrícula de comercio', obligatorio: true, costoBs: 80, dondeObtener: 'SEPREC / Banco o punto de pago' },
      { id: 'req-6-4', nombre: 'NIT (Número de Identificación Tributaria)', obligatorio: true, costoBs: 0, dondeObtener: 'SIN / Oficina virtual' },
      { id: 'req-6-5', nombre: 'Licencia de funcionamiento municipal', obligatorio: false, costoBs: 50, dondeObtener: 'Gobierno Autónomo Municipal (La Paz, El Alto, etc.)', nota: 'Requerida según el municipio y tipo de actividad.' },
    ],
    enlacesOficiales: [
      { nombre: 'SEPREC — Registro de Empresas', url: 'https://www.seprec.gob.bo/' },
      { nombre: 'SIN — NIT', url: 'https://www.sin.gob.bo/' },
    ],
  },
];

/**
 * Lista ordenada de instituciones para el filtro del MVP.
 */
export const INSTITUCIONES: Array<{ value: TramiteItem['institucion']; label: string }> = [
  { value: 'SEGIP', label: 'SEGIP' },
  { value: 'SERECÍ', label: 'SERECÍ' },
  { value: 'DIGEMIG', label: 'DIGEMIG (Migración)' },
  { value: 'Salud', label: 'Ministerio de Salud' },
  { value: 'SEPREC', label: 'SEPREC' },
];

export default { TRAMITES, INSTITUCIONES };
