import * as yup from 'yup';
import { section1Schema } from './section1Schemas';
import { section2Schema } from './section2Schemas';
import { section3Schema } from './section3Schemas';

export const operatingPlanFirstTemplateSchema = yup.object({
  id: yup.string().optional(),
  operating_plan_id: yup.number().optional().nullable(),

  // Carátula
  caratula_code_latex: yup.string().optional(),

  // Secciones
  ...section1Schema.fields,
  ...section2Schema.fields,
  ...section3Schema.fields
}).optional();

// Tipo TypeScript para el schema
export type OperatingPlanFirstTemplateFormData = yup.InferType<typeof operatingPlanFirstTemplateSchema>;
