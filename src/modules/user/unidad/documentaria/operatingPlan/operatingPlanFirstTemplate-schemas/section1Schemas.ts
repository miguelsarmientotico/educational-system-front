import * as yup from 'yup';
import {
  organigramaSchema,
  fodaSchema,
  beneficiosSchema
} from './baseSchemas';

export const section1Schema = yup.object({
  section_1_text: yup.string().optional(),

  // Section 1.1
  section_1_1_text: yup.string().optional(),

  // Section 1.2
  section_1_2_diagram: organigramaSchema,
  section_1_2_text: yup.string().optional(),

  // Section 1.3
  section_1_3_foda: fodaSchema,

  // Section 1.4
  section_1_4_beneficios: beneficiosSchema
}).optional();
