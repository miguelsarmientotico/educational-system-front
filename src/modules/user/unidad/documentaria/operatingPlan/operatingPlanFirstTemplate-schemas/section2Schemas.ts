import * as yup from 'yup';
import {
  programaSchema,
  gradoSchema,
  funcionamientoSchema,
  objetivosSchema,
  competenciaSchema,
  asignaturaWithCompetenciasSchema,
  estudioSchema,
  programaGradoSchema,
  planEstudioSchema,
  estrategiaSchema,
  sumillaSchema
} from './baseSchemas';

export const section2Schema = yup.object({

  // Section 2.1
  section_2_1_programa: programaSchema,

  // Section 2.2
  section_2_2_grado: gradoSchema,

  // Section 2.3
  section_2_3_text: yup.string().optional(),

  // Section 2.4
  section_2_4_text: yup.string().optional(),
  section_2_4_funcionamiento_list: yup.array().of(funcionamientoSchema).optional(),

  // Section 2.5
  section_2_5_text: yup.string().optional(),

  // Section 2.6
  section_2_6_objetivos: objetivosSchema,

  // Section 2.7
  section_2_7_competencias: yup.array().of(competenciaSchema).optional(),
  section_2_7_asignaturas_competencias: yup.array().of(asignaturaWithCompetenciasSchema).optional(),

  // Section 2.8
  section_2_8_text: yup.string().optional(),

  // Section 2.9
  section_2_9_text: yup.string().optional(),

  // Section 2.10
  section_2_10_text: yup.string().optional(),

  // Section 2.11
  section_2_11_actualizacion: yup.array().of(estudioSchema).optional(),
  section_2_11_path: yup.string().optional(),

  // Section 2.12
  section_2_12_denominacion: programaGradoSchema,
  section_2_12_plan_estudios: yup.array().of(planEstudioSchema).optional(),

  // Section 2.13
  section_2_13_text: yup.string().optional(),
  section_2_13_estrategias: yup.array().of(estrategiaSchema).optional(),

  // Section 2.14
  section_2_14_text: yup.string().optional(),

  // Section 2.15
  section_2_15_text: yup.string().optional(),

  // Section 2.16
  section_2_16_text: yup.string().optional(),

  // Section 2.16.1
  section_2_16_1_path: yup.string().optional(),

  // Section 2.16.2
  section_2_16_2_sumillas: yup.array().of(sumillaSchema).optional()
}).optional();
