import * as yup from 'yup';
import {
  ambienteDestinadoSchema,
  ambienteSchema,
  cajaSchema,
  distribucionIngresoSchema,
  estudianteSemestreSchema,
  flujoEgresoSchema,
  flujoIngresoSchema,
  necesidadAulaSchema,
  perfilDocenteSchema,
  ratioSemestreSchema,
  requerimientoSchema,
} from './baseSchemas';

export const operatingPlanSecondTemplateSchema = yup.object({
  id: yup.string().optional(),
  section_1_text: yup.string().optional(),
  section_2_text: yup.string().optional(),
  section_3_text: yup.string().optional(),
  section_4_1_text: yup.string().optional(),
  section_4_2_text: yup.string().optional(),
  section_4_2_estudiantes_semestre: yup.array().of(estudianteSemestreSchema).optional(),
  section_4_2_flujo_ingresos: yup.array().of(flujoIngresoSchema).optional(),
  section_4_2_flujo_egresos: yup.array().of(flujoEgresoSchema).optional(),
  section_4_2_flujo_caja: yup.array().of(cajaSchema).optional(),
  section_4_2_distribucion_ingresos: yup.array().of(distribucionIngresoSchema).optional(),
  section_5_necesidades_aula: yup.array().of(necesidadAulaSchema).optional(),
  section_5_ratio_estudiantes: yup.array().of(ratioSemestreSchema).optional(),
  section_5_ambientes: yup.array().of(ambienteSchema).optional(),
  section_5_ambientes_destinados: yup.array().of(ambienteDestinadoSchema).optional(),
  section_6_listado_docentes: yup.array().of(perfilDocenteSchema).optional(),
  section_6_requerimientos: yup.array().of(requerimientoSchema).optional()
}).optional();

// Tipo TypeScript para el schema
export type OperatingPlanSecondTemplateFormData = yup.InferType<typeof operatingPlanSecondTemplateSchema>;
