import * as yup from 'yup';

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
  formacion_docente: yup.array().of(yup.string().optional()).optional()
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
  denominacion_programa: yup.string().optional(),
  denominacion_grado: yup.string().optional()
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
  objetivos_generales: yup.array().of(yup.string().optional()).optional(),
  objetivos_especificos: yup.array().of(yup.string().optional()).optional()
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
  codigo_asignatura: yup.string().optional(),
  nombre_asignatura: yup.string().optional(),
  semestre_asignatura: yup.number().optional().nullable(),
  nombre_docente: yup.string().optional(),
  fecha_inicio: yup.date().optional().nullable(),
  fecha_fin: yup.date().optional().nullable()
}).optional();

// Schema para ProgramaGrado (2.12)
export const programaGradoSchema = yup.object({
  nombre_programa: yup.string().optional(),
  denominacion_grado: yup.string().optional()
}).optional();

// Schema para PlanEstudio (2.12)
export const planEstudioSchema = yup.object({
  codigo: yup.string().optional(),
  asignatura_nombre: yup.string().optional(),
  prerequisitos: yup.array().of(yup.string().optional()).optional(),
  asignatura_tipo: yup.string().optional(),
  creditos: yup.number().optional().nullable(),
  total_hrs: yup.number().optional().nullable(),
  presencial_hrs: yup.number().optional().nullable(),
  virtual_hrs: yup.number().optional().nullable()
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
  docente_nombre: yup.string().optional(),
  perfil_docente: yup.string().optional(),
  linea_investigacion: yup.string().optional()
}).optional();
