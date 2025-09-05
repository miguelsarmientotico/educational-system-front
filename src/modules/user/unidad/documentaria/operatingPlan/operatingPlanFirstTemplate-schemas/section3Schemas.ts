import * as yup from 'yup';
import { lineaIvestigacionWithDocenteSchema } from './baseSchemas';

export const section3Schema = yup.object({
  section_3_linea_investigaciones: yup.array().of(yup.string().optional()).optional(),
  section_3_linea_investigacion_with_docente: yup.array().of(lineaIvestigacionWithDocenteSchema).optional()
}).optional();
