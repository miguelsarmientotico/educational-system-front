import * as yup from 'yup';

// Schema para Organigrama (1.2)
export const organigramaSchema = yup.object({
  nivel1: yup.string().optional(),
  nivel2: yup.array().of(yup.string().optional()).optional()
}).optional();

// Schema para Foda (1.3)
export const fodaSchema = yup.object({
  fortalezas: yup.array().of(yup.string().optional()).optional(),
  oportunidades: yup.array().of(yup.string().optional()).optional(),
  debilidades: yup.array().of(yup.string().optional()).optional(),
  amenazas: yup.array().of(yup.string().optional()).optional()
}).optional();

// Schema para Beneficios (1.4)
export const beneficiosSchema = yup.object({
  personal: yup.array().of(yup.string().optional()).optional(),
  laboral: yup.array().of(yup.string().optional()).optional(),
  formacionDocente: yup.array().of(yup.string().optional()).optional()
}).optional();

// Schema para Programa (2.1)
export const programaSchema = yup.object({
  codigo: yup.string().optional(),
  nombre: yup.string().optional(),
  facultad: yup.string().optional(),
  local: yup.string().optional()
}).optional();

// Schema para Grado (2.2)
export const gradoSchema = yup.object({
  denominacionPrograma: yup.string().optional(),
  denominacionGrado: yup.string().optional()
}).optional();

// Schema para Funcionamiento (2.4)
export const funcionamientoSchema = yup.object({
  anio: yup.string().optional(),
  ingresantes: yup.number().optional().nullable(),
  matriculados: yup.number().optional().nullable(),
  egresados: yup.number().optional().nullable(),
  graduados: yup.number().optional().nullable()
}).optional();

// Schema para Objetivos (2.6)
export const objetivosSchema = yup.object({
  objetivosGenerales: yup.array().of(yup.string().optional()).optional(),
  objetivosEspecificos: yup.array().of(yup.string().optional()).optional()
}).optional();

// Schema para Competencia (2.7)
export const competenciaSchema = yup.object({
  codigo: yup.string().optional(),
  descripcion: yup.string().optional()
}).optional();

// Schema para AsignaturaWithCompetencias (2.7)
export const asignaturaWithCompetenciasSchema = yup.object({
  semestre: yup.number().optional().nullable(),
  nombre: yup.string().optional(),
  competencias: yup.array().of(yup.string().optional()).optional()
}).optional();

// Schema para Estudio (2.11)
export const estudioSchema = yup.object({
  codigoAsignatura: yup.string().optional(),
  nombreAsignatura: yup.string().optional(),
  semestreAsignatura: yup.number().optional().nullable(),
  nombreDocente: yup.string().optional(),
  fechaInicio: yup.date().optional().nullable(),
  fechaFin: yup.date().optional().nullable()
}).optional();

// Schema para ProgramaGrado (2.12)
export const programaGradoSchema = yup.object({
  nombrePrograma: yup.string().optional(),
  denominacionGrado: yup.string().optional()
}).optional();

// Schema para PlanEstudio (2.12)
export const planEstudioSchema = yup.object({
  codigo: yup.string().optional(),
  asignaturaNombre: yup.string().optional(),
  prerequisitos: yup.array().of(yup.string().optional()).optional(),
  asignaturaTipo: yup.string().optional(),
  creditos: yup.number().optional().nullable(),
  totalHrs: yup.number().optional().nullable(),
  presencialHrs: yup.number().optional().nullable(),
  virtualHrs: yup.number().optional().nullable()
}).optional();

// Schema para Estrategia (2.13)
export const estrategiaSchema = yup.object({
  estrategia: yup.string().optional(),
  instrumentos: yup.array().of(yup.string().optional()).optional()
}).optional();

// Schema para Sumilla (2.16.2)
export const sumillaSchema = yup.object({
  asignatura: yup.string().optional(),
  sumilla: yup.string().optional()
}).optional();

// Schema para LineaInvestigacionWithDocente (3)
export const lineaIvestigacionWithDocenteSchema = yup.object({
  docenteNombre: yup.string().optional(),
  perfilDocente: yup.string().optional(),
  lineaInvestigacion: yup.string().optional()
}).optional();
