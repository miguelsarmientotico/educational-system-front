import { OperatingPlanFirstTemplate } from "@/core/models/OperatingPlanFirstTemplate"

export const initialOperatingPlanFirstTemplateValues: Partial<OperatingPlanFirstTemplate> = {
  // Section 1
  section_1_text: '',

  // Section 1.1
  section_1_1_text: '',

  // Section 1.2
  section_1_2_diagram: {
    nivel1: '',
    nivel2: []
  },
  section_1_2_text: '',

  // Section 1.3
  section_1_3_foda: {
    fortalezas: [],
    oportunidades: [],
    debilidades: [],
    amenazas: []
  },

  // Section 1.4
  section_1_4_beneficios: {
    personal: [],
    laboral: [],
    formacionDocente: []
  },

  // Section 2
  // (solo título, no tiene campos de datos)

  // Section 2.1
  section_2_1_programa: {
    codigo: '',
    nombre: '',
    facultad: '',
    local: ''
  },

  // Section 2.2
  section_2_2_grado: {
    denominacionPrograma: '',
    denominacionGrado: ''
  },

  // Section 2.3
  section_2_3_text: '',

  // Section 2.4
  section_2_4_text: '',
  section_2_4_funcionamiento_list: [],

  // Section 2.5
  section_2_5_text: '',

  // Section 2.6
  section_2_6_objetivos: {
    objetivosGenerales: [],
    objetivosEspecificos: []
  },

  // Section 2.7
  section_2_7_competencias: [],
  section_2_7_asignaturas_competencias: [],

  // Section 2.8
  section_2_8_text: '',

  // Section 2.9
  section_2_9_text: '',

  // Section 2.10
  section_2_10_text: '',

  // Section 2.11
  section_2_11_actualizacion: [],
  section_2_11_path: '',

  // Section 2.12
  section_2_12_denominacion: {
    nombrePrograma: '',
    denominacionGrado: ''
  },
  section_2_12_plan_estudios: [],

  // Section 2.13
  section_2_13_text: '',
  section_2_13_estrategias: [],

  // Section 2.14
  section_2_14_text: '',

  // Section 2.15
  section_2_15_text: '',

  // Section 2.16
  section_2_16_text: '',

  // Section 2.16.1
  section_2_16_1_path: '',

  // Section 2.16.2
  section_2_16_2_sumillas: [],

  // Section 3
  section_3_linea_investigaciones: [],
  section_3_linea_investigacion_with_docente: []
};
