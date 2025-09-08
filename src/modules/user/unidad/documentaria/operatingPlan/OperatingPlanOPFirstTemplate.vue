<script setup lang="ts">
import { onMounted, reactive, ref } from 'vue';
import * as _ from 'lodash';
import { useRoute } from 'vue-router';
import type { OperatingPlanFirstTemplate } from '@/core/models/OperatingPlanFirstTemplate';
import { useOperatingPlanFirstTemplateService } from '@/core/services/operatingPlanFirstTemplate-service';
import { useOperatingPlanFirstTemplateForm } from './composables/useOperatingPlanFirstTemplateForm';
import FodaForm from './components/operatingPlanFirstTemplate/FodaForm.vue';
import BeneficiosForm from './components/operatingPlanFirstTemplate/BeneficiosForm.vue';
import ProgramaForm from './components/operatingPlanFirstTemplate/ProgramaForm.vue';
import ArrayFuncionamientoForm from './components/operatingPlanFirstTemplate/ArrayFuncionamientoForm.vue';
import ObjetivosForm from './components/operatingPlanFirstTemplate/ObjetivosForm.vue';
import ArrayCompetenciaForm from './components/operatingPlanFirstTemplate/ArrayCompetenciaForm.vue';
import ArrayEstudioForm from './components/operatingPlanFirstTemplate/ArrayEstudioForm.vue';
import ProgramaGradoForm from './components/operatingPlanFirstTemplate/ProgramaGradoForm.vue';
import ArrayPlanEstudioForm from './components/operatingPlanFirstTemplate/ArrayPlanEstudioForm.vue';
import ArrayEstrategiaForm from './components/operatingPlanFirstTemplate/ArrayEstrategiaForm.vue';
import ArraySumillaForm from './components/operatingPlanFirstTemplate/ArraySumillaForm.vue';
import ArrayInput from './components/operatingPlanFirstTemplate/ArrayInput.vue';
import ArrayLineaInvestigacionWithDocenteForm from './components/operatingPlanFirstTemplate/ArrayLineaInvestigacionWithDocenteForm.vue';

const {
  // Estado
  loading,
  error,
  values,
  errors,
  isSubmitting,
  isFieldSaving,

  // Methods
  loadOperatingPlanFirstTemplateData,
  saveField,
  saveFields,
  saveSection,
  createFieldWithAutoSave
} = useOperatingPlanFirstTemplateForm();

const operatingPlanFirstTemplateService = useOperatingPlanFirstTemplateService();
const route = useRoute();
const formOperatingPlanFirstTemplate = ref<Partial<OperatingPlanFirstTemplate>>({});
const {operatingPlanId} = route.params;

// Init
onMounted(async() => {
  await loadOperatingPlanFirstTemplateData(operatingPlanId as unknown as number);
  formOperatingPlanFirstTemplate.value = operatingPlanFirstTemplateService.operatingPlanFirstTemplate;
});

const section_1_text = createFieldWithAutoSave('section_1_text',
  operatingPlanId as unknown as number);
const section_1_1_text = createFieldWithAutoSave('section_1_1_text',
  operatingPlanId as unknown as number);
const section_1_2_diagram_nivel1 = createFieldWithAutoSave('section_1_2_diagram.nivel1',
operatingPlanId as unknown as number);
const section_1_2_diagram_nivel2 = createFieldWithAutoSave('section_1_2_diagram.nivel2',
operatingPlanId as unknown as number);
const section_1_2_text = createFieldWithAutoSave('section_1_2_text',
operatingPlanId as unknown as number);
const section_1_3_foda = createFieldWithAutoSave('section_1_3_foda',
operatingPlanId as unknown as number);
const section_1_4_beneficios = createFieldWithAutoSave('section_1_4_beneficios',
operatingPlanId as unknown as number);
const section_2_1_programa = createFieldWithAutoSave('section_2_1_programa',
operatingPlanId as unknown as number);
const section_2_2_grado_denominacionPrograma = createFieldWithAutoSave('section_2_2_grado.denominacionPrograma',
operatingPlanId as unknown as number);
const section_2_2_grado_denominacionGrado = createFieldWithAutoSave('section_2_2_grado.denominacionGrado',
operatingPlanId as unknown as number);
const section_2_3_text = createFieldWithAutoSave('section_2_3_text',
operatingPlanId as unknown as number);
const section_2_4_text = createFieldWithAutoSave('section_2_4_text',
operatingPlanId as unknown as number);
const section_2_4_funcionamiento_list = createFieldWithAutoSave('section_2_4_funcionamiento_list',
operatingPlanId as unknown as number);
const section_2_5_text = createFieldWithAutoSave('section_2_5_text',
operatingPlanId as unknown as number);
const section_2_6_objetivos = createFieldWithAutoSave('section_2_6_objetivos',
operatingPlanId as unknown as number);
const section_2_7_competencias = createFieldWithAutoSave('section_2_7_competencias',
operatingPlanId as unknown as number);
const section_2_7_asignaturas_competencias = createFieldWithAutoSave('section_2_7_asignaturas_competencias',
operatingPlanId as unknown as number);
const section_2_8_text = createFieldWithAutoSave('section_2_8_text',
operatingPlanId as unknown as number);
const section_2_9_text = createFieldWithAutoSave('section_2_9_text',
operatingPlanId as unknown as number);
const section_2_10_text = createFieldWithAutoSave('section_2_10_text',
operatingPlanId as unknown as number);
const section_2_11_actualizacion = createFieldWithAutoSave('section_2_11_actualizacion',
operatingPlanId as unknown as number);
const section_2_12_denominacion = createFieldWithAutoSave('section_2_12_denominacion',
operatingPlanId as unknown as number);
const section_2_12_plan_estudios = createFieldWithAutoSave('section_2_12_plan_estudios',
operatingPlanId as unknown as number);
const section_2_13_text = createFieldWithAutoSave('section_2_13_text',
operatingPlanId as unknown as number);
const section_2_13_estrategias = createFieldWithAutoSave('section_2_13_estrategias',
operatingPlanId as unknown as number);
const section_2_14_text = createFieldWithAutoSave('section_2_14_text',
operatingPlanId as unknown as number);
const section_2_15_text = createFieldWithAutoSave('section_2_15_text',
operatingPlanId as unknown as number);
const section_2_16_text = createFieldWithAutoSave('section_2_16_text',
operatingPlanId as unknown as number);
const section_2_16_1_path = createFieldWithAutoSave('section_2_16_1_path',
operatingPlanId as unknown as number);
const section_2_16_2_sumillas = createFieldWithAutoSave('section_2_16_2_sumillas',
operatingPlanId as unknown as number);
const section_3_linea_investigaciones = createFieldWithAutoSave('section_3_linea_investigaciones',
  operatingPlanId as unknown as number);
const section_3_linea_investigacion_with_docente = createFieldWithAutoSave('section_3_linea_investigacion_with_docente',
operatingPlanId as unknown as number);

/*
const fortalezas = reactive<string[]>([]);
const oportunidades = reactive([]);
const debilidades = reactive([]);
const amenazas = reactive([]);

const addFortaleza = () => {
  fortalezas.push('');
}
const addOportunidad = () => {
  oportunidades.push('');
}
const addDebilidad = () => {
  debilidades.push('');
}
const addAmenaza = () => {
  amenazas.push('');
}
*/


</script>
<template>
  <div>
    <div class="card">
      <div class="font-semibold text-xl mb-4">Plan de Funcionamiento</div>
      <Stepper value="1">
        <StepList>
          <Step value="1">Presentacion</Step>
          <Step value="2">Plan de Estudios I</Step>
          <Step value="3">Plan de Estudios II</Step>
          <Step value="4">Plan de Estudios III</Step>
          <Step value="5">Plan de Estudios IV</Step>
          <Step value="6">Linea de Investigacion del Programa</Step>
        </StepList>
        <StepPanels>
          <StepPanel v-slot="{ activateCallback }" value="1">
            <div class="flex flex-col w-full gap-4">
              <!-- Presentacion -->
              <div class="flex flex-col border-2 border-dashed border-surface-200
                dark:border-surface-700 rounded p-4 w-full">
                <div class="flex flex-row justify-between items-center">
                  <div class="font-semibold text-xl">{{formOperatingPlanFirstTemplate.section_1_title}}</div>
                  <Button label="Guardar" icon="pi pi-save" iconPos="top"
                    @click="section_1_text.updateWithValidation"
                    :disabled="section_1_text.isSubmitting.value"/>
                </div>
                <Message severity="info" size="large" icon="pi pi-info-circle" class="mt-4 mb-4">
                  <div v-html="formOperatingPlanFirstTemplate.section_1_guide"></div>
                </Message>
                <Editor editorStyle="height: 160px" v-model="section_1_text.field.value"
                  v-bind="section_1_text.fieldProps" autofocus >
                  <template v-slot:toolbar>
                    <span class="ql-formats">
                      <button v-tooltip.bottom="'Bold'" class="ql-bold"></button>
                      <button v-tooltip.bottom="'Italic'" class="ql-italic"></button>
                      <button v-tooltip.bottom="'Underline'" class="ql-underline"></button>
                      <button v-tooltip.bottom="'Bullet List'" class="ql-list" value="bullet"></button>
                      <button v-tooltip.bottom="'Numbered List'" class="ql-list" value="ordered"></button>
                    </span>
                  </template>
                </Editor>
              </div>
              <!-- Base Legal -->
              <div class="flex flex-col border-2 border-dashed border-surface-200
                dark:border-surface-700 rounded p-4 w-full">
                <div class="flex flex-row justify-between items-center">
                  <div class="font-semibold text-xl">{{formOperatingPlanFirstTemplate.section_1_1_title}}</div>
                  <Button label="Guardar" icon="pi pi-save" iconPos="top"
                    @click="section_1_1_text.updateWithValidation"
                    :disabled="section_1_1_text.isSubmitting.value"/>
                </div>
                <Message severity="info" size="large" icon="pi pi-info-circle" class="mt-4 mb-4">
                  <div v-html="formOperatingPlanFirstTemplate.section_1_1_guide"></div>
                </Message>
                <Editor editorStyle="height: 160px" v-model="section_1_1_text.field.value"
                  v-bind="section_1_1_text.fieldProps" autofocus >
                  <template v-slot:toolbar>
                    <span class="ql-formats">
                      <button v-tooltip.bottom="'Bold'" class="ql-bold"></button>
                      <button v-tooltip.bottom="'Italic'" class="ql-italic"></button>
                      <button v-tooltip.bottom="'Underline'" class="ql-underline"></button>
                      <button v-tooltip.bottom="'Bullet List'" class="ql-list" value="bullet"></button>
                      <button v-tooltip.bottom="'Numbered List'" class="ql-list" value="ordered"></button>
                    </span>
                  </template>
                </Editor>
              </div>
              <!-- Organigrama -->
              <div class="flex flex-col border-2 border-dashed border-surface-200
                dark:border-surface-700 rounded p-4 w-full">
                <div class="flex flex-row justify-between items-center">
                  <div class="font-semibold text-xl">{{formOperatingPlanFirstTemplate.section_1_2_title}}</div>
                  <Button label="Guardar" icon="pi pi-save" iconPos="top"
                    @click="section_1_2_text.updateWithValidation"
                    :disabled="section_1_2_text.isSubmitting.value"/>
                </div>
                <Message severity="info" size="large" icon="pi pi-info-circle" class="mt-4 mb-4">
                  <div v-html="formOperatingPlanFirstTemplate.section_1_2_guide"></div>
                </Message>
                <label for="name" class="block font-bold mt-2 mb-2">Descripcion Organigrama</label>
                <Editor editorStyle="height: 120px" v-model="section_1_2_text.field.value"
                  v-bind="section_1_2_text.fieldProps" autofocus >
                  <template v-slot:toolbar>
                    <span class="ql-formats">
                      <button v-tooltip.bottom="'Bold'" class="ql-bold"></button>
                      <button v-tooltip.bottom="'Italic'" class="ql-italic"></button>
                      <button v-tooltip.bottom="'Underline'" class="ql-underline"></button>
                      <button v-tooltip.bottom="'Bullet List'" class="ql-list" value="bullet"></button>
                      <button v-tooltip.bottom="'Numbered List'" class="ql-list" value="ordered"></button>
                    </span>
                  </template>
                </Editor>
                <label for="name" class="block font-bold mt-4 mb-2">Subir Organigrama</label>
                <FileUpload ref="imporFileUploadRef" name="file"
                  :url="`http://localhost:8000/api/program/${unitId}/import`"
                  @before-send="beforeSend" @upload="upload"
                  :multiple="false" accept=".xlsx, application/vnd.openxmlformats-officedocument.spreadsheetml.sheet" :maxFileSize="1000000">
                  <template #empty>
                    <span>Drag and drop files to here to upload.</span>
                  </template>
                </FileUpload>
              </div>
              <!-- Analisis Situacional -->
              <div class="flex flex-col border-2 border-dashed border-surface-200
                dark:border-surface-700 rounded p-4 w-full">
                <div class="flex flex-row justify-between items-center">
                  <div class="font-semibold text-xl">{{formOperatingPlanFirstTemplate.section_1_3_title}}</div>
                  <Button label="Guardar" icon="pi pi-save" iconPos="top"
                    @click="section_1_3_foda.updateWithValidation"
                    :disabled="section_1_3_foda.isSubmitting.value"/>
                </div>
                <Message severity="info" size="large" icon="pi pi-info-circle" class="mt-4 mb-2">
                  <div v-html="formOperatingPlanFirstTemplate.section_1_3_guide"></div>
                </Message>
                <FodaForm v-model="section_1_3_foda.field.value" />
              </div>
              <!-- Beneficios de Optar por la Maestria -->
              <div class="flex flex-col border-2 border-dashed border-surface-200
                dark:border-surface-700 rounded p-4 w-full">
                <div class="flex flex-row justify-between items-center">
                  <div class="font-semibold text-xl">{{formOperatingPlanFirstTemplate.section_1_4_title}}</div>
                  <Button label="Guardar" icon="pi pi-save" iconPos="top"
                    @click="section_1_4_beneficios.updateWithValidation"
                    :disabled="section_1_4_beneficios.isSubmitting.value"/>
                </div>
                <Message severity="info" size="large" icon="pi pi-info-circle" class="mt-4 mb-4">
                  <div v-html="formOperatingPlanFirstTemplate.section_1_4_guide"></div>
                </Message>
                <BeneficiosForm v-model="section_1_4_beneficios.field.value" />
              </div>
            </div>
            <div class="flex pt-6 justify-end">
              <Button label="Next" icon="pi pi-arrow-right" iconPos="right" @click="activateCallback('2')" />
            </div>
          </StepPanel>
          <StepPanel v-slot="{ activateCallback }" value="2">
            <div class="flex flex-col w-full gap-4">
              <!-- Denominacion del Programa de Maestria -->
              <div class="flex flex-col border-2 border-dashed border-surface-200
                dark:border-surface-700 rounded p-4 w-full">
                <div class="flex flex-row justify-between items-center">
                  <div class="font-semibold text-xl">{{formOperatingPlanFirstTemplate.section_2_1_title}}</div>
                  <Button label="Guardar" icon="pi pi-save" iconPos="top"
                    @click="section_2_1_programa.updateWithValidation"
                    :disabled="section_2_1_programa.isSubmitting.value"/>
                </div>
                <Message severity="info" size="large" icon="pi pi-info-circle" class="mt-4 mb-4">
                  <div v-html="formOperatingPlanFirstTemplate.section_2_1_guide"></div>
                </Message>
                <ProgramaForm v-model="section_2_1_programa.field.value" />
              </div>
              <!-- Denominacion del Grado -->
              <div class="flex flex-col border-2 border-dashed border-surface-200
                dark:border-surface-700 rounded p-4 w-full">
                <div class="flex flex-row justify-between items-center">
                  <div class="font-semibold text-xl">{{formOperatingPlanFirstTemplate.section_2_2_title}}</div>
                  <Button label="Guardar" icon="pi pi-save" iconPos="top"
                    @click="section_1_text.updateWithValidation"
                    :disabled="section_1_text.isSubmitting.value"/>
                </div>
                <Message severity="info" size="large" icon="pi pi-info-circle" class="mt-4 mb-4">
                  <div v-html="formOperatingPlanFirstTemplate.section_2_2_guide"></div>
                </Message>
              </div>
              <!-- Resolucion de Creacion y fecha de creacion del programa -->
              <div class="flex flex-col border-2 border-dashed border-surface-200
                dark:border-surface-700 rounded p-4 w-full">
                <div class="flex flex-row justify-between items-center">
                  <div class="font-semibold text-xl">{{formOperatingPlanFirstTemplate.section_2_3_title}}</div>
                  <Button label="Guardar" icon="pi pi-save" iconPos="top"
                    @click="section_2_3_text.updateWithValidation"
                    :disabled="section_2_3_text.isSubmitting.value"/>
                </div>
                <Message severity="info" size="large" icon="pi pi-info-circle" class="mt-4 mb-4">
                  <div v-html="formOperatingPlanFirstTemplate.section_2_3_guide"></div>
                </Message>
                <Editor editorStyle="height: 320px" v-model="section_2_3_text.field.value"
                  v-bind="section_2_3_text.fieldProps" autofocus >
                  <template v-slot:toolbar>
                    <span class="ql-formats">
                      <button v-tooltip.bottom="'Bold'" class="ql-bold"></button>
                      <button v-tooltip.bottom="'Italic'" class="ql-italic"></button>
                      <button v-tooltip.bottom="'Underline'" class="ql-underline"></button>
                      <button v-tooltip.bottom="'Bullet List'" class="ql-list" value="bullet"></button>
                      <button v-tooltip.bottom="'Numbered List'" class="ql-list" value="ordered"></button>
                    </span>
                  </template>
                </Editor>
              </div>
              <!-- Funcionamiento -->
              <div class="flex flex-col border-2 border-dashed border-surface-200
                dark:border-surface-700 rounded p-4 w-full">
                <div class="flex flex-row justify-between items-center">
                  <div class="font-semibold
                    text-xl">{{formOperatingPlanFirstTemplate.section_2_4_title}} (Descripcion)</div>
                  <Button label="Guardar" icon="pi pi-save" iconPos="top"
                    @click="section_2_4_text.updateWithValidation"
                    :disabled="section_2_4_text.isSubmitting.value"/>
                </div>
                <Message severity="info" size="large" icon="pi pi-info-circle" class="mt-4 mb-4">
                  <div v-html="formOperatingPlanFirstTemplate.section_2_4_guide"></div>
                </Message>
                <Editor editorStyle="height: 320px" v-model="section_2_4_text.field.value"
                  v-bind="section_2_4_text.fieldProps" autofocus >
                  <template v-slot:toolbar>
                    <span class="ql-formats">
                      <button v-tooltip.bottom="'Bold'" class="ql-bold"></button>
                      <button v-tooltip.bottom="'Italic'" class="ql-italic"></button>
                      <button v-tooltip.bottom="'Underline'" class="ql-underline"></button>
                      <button v-tooltip.bottom="'Bullet List'" class="ql-list" value="bullet"></button>
                      <button v-tooltip.bottom="'Numbered List'" class="ql-list" value="ordered"></button>
                    </span>
                  </template>
                </Editor>
                <Divider />
                <div class="flex flex-row justify-between items-center">
                  <div class="font-semibold
                    text-xl">{{formOperatingPlanFirstTemplate.section_2_4_title}} (Cuadro
                    Comparativo)</div>
                  <Button label="Guardar" icon="pi pi-save" iconPos="top"
                    @click="section_2_4_text.updateWithValidation"
                    :disabled="section_2_4_text.isSubmitting.value"/>
                </div>
                <Message severity="info" size="large" icon="pi pi-info-circle" class="mt-4 mb-4">
                  <div v-html="formOperatingPlanFirstTemplate.section_2_4_guide"></div>
                </Message>
                <ArrayFuncionamientoForm v-model="section_2_4_funcionamiento_list.field.value" />
              </div>
              <!-- Modalidad de Estudios -->
              <div class="flex flex-col border-2 border-dashed border-surface-200
                dark:border-surface-700 rounded p-4 w-full">
                <div class="flex flex-row justify-between items-center">
                  <div class="font-semibold text-xl">{{formOperatingPlanFirstTemplate.section_2_5_title}}</div>
                  <Button label="Guardar" icon="pi pi-save" iconPos="top"
                    @click="section_2_5_text.updateWithValidation"
                    :disabled="section_2_5_text.isSubmitting.value"/>
                </div>
                <Message severity="info" size="large" icon="pi pi-info-circle" class="mt-4 mb-4">
                  <div v-html="formOperatingPlanFirstTemplate.section_2_5_guide"></div>
                </Message>
                <Editor editorStyle="height: 320px" v-model="section_2_5_text.field.value"
                  v-bind="section_2_5_text.fieldProps" autofocus >
                  <template v-slot:toolbar>
                    <span class="ql-formats">
                      <button v-tooltip.bottom="'Bold'" class="ql-bold"></button>
                      <button v-tooltip.bottom="'Italic'" class="ql-italic"></button>
                      <button v-tooltip.bottom="'Underline'" class="ql-underline"></button>
                      <button v-tooltip.bottom="'Bullet List'" class="ql-list" value="bullet"></button>
                      <button v-tooltip.bottom="'Numbered List'" class="ql-list" value="ordered"></button>
                    </span>
                  </template>
                </Editor>
              </div>
            </div>
            <div class="flex pt-6 justify-between">
              <Button label="Back" severity="secondary" icon="pi pi-arrow-left" @click="activateCallback('1')" />
              <Button label="Next" icon="pi pi-arrow-right" iconPos="right" @click="activateCallback('3')" />
            </div>
          </StepPanel>
          <StepPanel v-slot="{ activateCallback }" value="3">
            <div class="flex flex-col w-full gap-4">
              <!-- Objetivos Academicos -->
              <div class="flex flex-col border-2 border-dashed border-surface-200
                dark:border-surface-700 rounded p-4 w-full">
                <div class="flex flex-row justify-between items-center">
                  <div class="font-semibold text-xl">{{formOperatingPlanFirstTemplate.section_2_6_title}}</div>
                  <Button label="Guardar" icon="pi pi-save" iconPos="top"
                    @click="section_2_6_objetivos.updateWithValidation"
                    :disabled="section_2_6_objetivos.isSubmitting.value"/>
                </div>
                <Message severity="info" size="large" icon="pi pi-info-circle" class="mt-4 mb-4">
                  <div v-html="formOperatingPlanFirstTemplate.section_2_6_guide"></div>
                </Message>
                <ObjetivosForm v-model="section_2_6_objetivos.field.value" />
              </div>
              <!-- Competencias -->
              <div class="flex flex-col border-2 border-dashed border-surface-200
                dark:border-surface-700 rounded p-4 w-full">
                <div class="flex flex-row justify-between items-center">
                  <div class="font-semibold text-xl">{{formOperatingPlanFirstTemplate.section_2_7_title}}</div>
                  <Button label="Guardar" icon="pi pi-save" iconPos="top"
                    @click="section_1_text.updateWithValidation"
                    :disabled="section_1_text.isSubmitting.value"/>
                </div>
                <Message severity="info" size="large" icon="pi pi-info-circle" class="mt-4 mb-4">
                  <div v-html="formOperatingPlanFirstTemplate.section_2_7_guide"></div>
                </Message>
                <ArrayCompetenciaForm v-model="section_2_7_competencias.field.value" />
                <Divider />
                <div class="flex flex-row justify-between items-center">
                  <div class="font-semibold
                    text-xl">{{formOperatingPlanFirstTemplate.section_2_7_title}} - Asignaturas</div>
                  <Button label="Guardar" icon="pi pi-save" iconPos="top"
                    @click="section_1_text.updateWithValidation"
                    :disabled="section_1_text.isSubmitting.value"/>
                </div>
                <Message severity="info" size="large" icon="pi pi-info-circle" class="mt-4 mb-4">
                  <div v-html="formOperatingPlanFirstTemplate.section_1_guide"></div>
                </Message>
                <ArrayCompetenciaForm v-model="section_2_7_competencias.field.value" />
              </div>
              <!-- Perfil del Egresado/Graduado -->
              <div class="flex flex-col border-2 border-dashed border-surface-200
                dark:border-surface-700 rounded p-4 w-full">
                <div class="flex flex-row justify-between items-center">
                  <div class="font-semibold text-xl">{{formOperatingPlanFirstTemplate.section_2_8_title}}</div>
                  <Button label="Guardar" icon="pi pi-save" iconPos="top"
                    @click="section_2_8_text.updateWithValidation"
                    :disabled="section_2_8_text.isSubmitting.value"/>
                </div>
                <Message severity="info" size="large" icon="pi pi-info-circle" class="mt-4 mb-4">
                  <div v-html="formOperatingPlanFirstTemplate.section_2_8_guide"></div>
                </Message>
                <Editor editorStyle="height: 320px" v-model="section_2_8_text.field.value"
                  v-bind="section_2_8_text.fieldProps" autofocus >
                  <template v-slot:toolbar>
                    <span class="ql-formats">
                      <button v-tooltip.bottom="'Bold'" class="ql-bold"></button>
                      <button v-tooltip.bottom="'Italic'" class="ql-italic"></button>
                      <button v-tooltip.bottom="'Underline'" class="ql-underline"></button>
                      <button v-tooltip.bottom="'Bullet List'" class="ql-list" value="bullet"></button>
                      <button v-tooltip.bottom="'Numbered List'" class="ql-list" value="ordered"></button>
                    </span>
                  </template>
                </Editor>
              </div>
              <!-- Estructura Curricular -->
              <div class="flex flex-col border-2 border-dashed border-surface-200
                dark:border-surface-700 rounded p-4 w-full">
                <div class="flex flex-row justify-between items-center">
                  <div class="font-semibold text-xl">{{formOperatingPlanFirstTemplate.section_2_9_title}}</div>
                  <Button label="Guardar" icon="pi pi-save" iconPos="top"
                    @click="section_2_9_text.updateWithValidation"
                    :disabled="section_2_9_text.isSubmitting.value"/>
                </div>
                <Message severity="info" size="large" icon="pi pi-info-circle" class="mt-4 mb-4">
                  <div v-html="formOperatingPlanFirstTemplate.section_2_9_guide"></div>
                </Message>
                <Editor editorStyle="height: 320px" v-model="section_2_9_text.field.value"
                  v-bind="section_2_9_text.fieldProps" autofocus >
                  <template v-slot:toolbar>
                    <span class="ql-formats">
                      <button v-tooltip.bottom="'Bold'" class="ql-bold"></button>
                      <button v-tooltip.bottom="'Italic'" class="ql-italic"></button>
                      <button v-tooltip.bottom="'Underline'" class="ql-underline"></button>
                      <button v-tooltip.bottom="'Bullet List'" class="ql-list" value="bullet"></button>
                      <button v-tooltip.bottom="'Numbered List'" class="ql-list" value="ordered"></button>
                    </span>
                  </template>
                </Editor>
              </div>
              <!-- Duracion del Programa en Anios -->
              <div class="flex flex-col border-2 border-dashed border-surface-200
                dark:border-surface-700 rounded p-4 w-full">
                <div class="flex flex-row justify-between items-center">
                  <div class="font-semibold text-xl">{{formOperatingPlanFirstTemplate.section_2_10_title}}</div>
                  <Button label="Guardar" icon="pi pi-save" iconPos="top"
                    @click="section_2_10_text.updateWithValidation"
                    :disabled="section_2_10_text.isSubmitting.value"/>
                </div>
                <Message severity="info" size="large" icon="pi pi-info-circle" class="mt-4 mb-4">
                  <div v-html="formOperatingPlanFirstTemplate.section_2_10_guide"></div>
                </Message>
                <Editor editorStyle="height: 320px" v-model="section_2_10_text.field.value"
                  v-bind="section_2_10_text.fieldProps" autofocus >
                  <template v-slot:toolbar>
                    <span class="ql-formats">
                      <button v-tooltip.bottom="'Bold'" class="ql-bold"></button>
                      <button v-tooltip.bottom="'Italic'" class="ql-italic"></button>
                      <button v-tooltip.bottom="'Underline'" class="ql-underline"></button>
                      <button v-tooltip.bottom="'Bullet List'" class="ql-list" value="bullet"></button>
                      <button v-tooltip.bottom="'Numbered List'" class="ql-list" value="ordered"></button>
                    </span>
                  </template>
                </Editor>
              </div>
            </div>
            <div class="flex pt-6 justify-between">
              <Button label="Back" severity="secondary" icon="pi pi-arrow-left"
                @click="activateCallback('2')" />
              <Button label="Next" icon="pi pi-arrow-right" iconPos="right"
                @click="activateCallback('4')" />
            </div>
          </StepPanel>
          <StepPanel v-slot="{ activateCallback }" value="4">
            <div class="flex flex-col w-full gap-4">
              <!-- Documento de Actualizacion del Plan Curricular -->
              <div class="flex flex-col border-2 border-dashed border-surface-200
                dark:border-surface-700 rounded p-4 w-full">
                <div class="flex flex-row justify-between items-center">
                  <div class="font-semibold text-xl">{{formOperatingPlanFirstTemplate.section_2_11_title}}</div>
                  <Button label="Guardar" icon="pi pi-save" iconPos="top"
                    @click="section_1_text.updateWithValidation"
                    :disabled="section_1_text.isSubmitting.value"/>
                </div>
                <Message severity="info" size="large" icon="pi pi-info-circle" class="mt-4 mb-4">
                  <div v-html="formOperatingPlanFirstTemplate.section_2_11_guide"></div>
                </Message>
                <ArrayEstudioForm v-model="section_2_11_actualizacion.field.value" />
              </div>
              <!-- Plan de Estudios -->
              <div class="flex flex-col border-2 border-dashed border-surface-200
                dark:border-surface-700 rounded p-4 w-full">
                <div class="flex flex-row justify-between items-center">
                  <div class="font-semibold text-xl">{{formOperatingPlanFirstTemplate.section_2_12_title}}</div>
                  <Button label="Guardar" icon="pi pi-save" iconPos="top"
                    @click="section_1_text.updateWithValidation"
                    :disabled="section_1_text.isSubmitting.value"/>
                </div>
                <Message severity="info" size="large" icon="pi pi-info-circle" class="mt-4 mb-4">
                  <div v-html="formOperatingPlanFirstTemplate.section_2_12_guide"></div>
                </Message>
                <ProgramaGradoForm v-model="section_2_12_denominacion.field.value" />
                <ArrayPlanEstudioForm v-model="section_2_12_plan_estudios.field.value" />
              </div>
              <!-- Estrategias de Ensenanza y Aprendizaje -->
              <div class="flex flex-col border-2 border-dashed border-surface-200
                dark:border-surface-700 rounded p-4 w-full">
                <div class="flex flex-row justify-between items-center">
                  <div class="font-semibold text-xl">{{formOperatingPlanFirstTemplate.section_2_13_title}}</div>
                  <Button label="Guardar" icon="pi pi-save" iconPos="top"
                    @click="section_1_text.updateWithValidation"
                    :disabled="section_1_text.isSubmitting.value"/>
                </div>
                <Message severity="info" size="large" icon="pi pi-info-circle" class="mt-4 mb-4">
                  <div v-html="formOperatingPlanFirstTemplate.section_1_guide"></div>
                </Message>
                <ArrayEstrategiaForm v-model="section_2_13_estrategias.field.value" />
              </div>
              <!-- Metodos de Ensenanza -->
              <div class="flex flex-col border-2 border-dashed border-surface-200
                dark:border-surface-700 rounded p-4 w-full">
                <div class="flex flex-row justify-between items-center">
                  <div class="font-semibold text-xl">{{formOperatingPlanFirstTemplate.section_2_14_title}}</div>
                  <Button label="Guardar" icon="pi pi-save" iconPos="top"
                    @click="section_2_14_text.updateWithValidation"
                    :disabled="section_2_14_text.isSubmitting.value"/>
                </div>
                <Message severity="info" size="large" icon="pi pi-info-circle" class="mt-4 mb-4">
                  <div v-html="formOperatingPlanFirstTemplate.section_2_14_guide"></div>
                </Message>
                <Editor editorStyle="height: 320px" v-model="section_2_14_text.field.value"
                  v-bind="section_1_text.fieldProps" autofocus >
                  <template v-slot:toolbar>
                    <span class="ql-formats">
                      <button v-tooltip.bottom="'Bold'" class="ql-bold"></button>
                      <button v-tooltip.bottom="'Italic'" class="ql-italic"></button>
                      <button v-tooltip.bottom="'Underline'" class="ql-underline"></button>
                      <button v-tooltip.bottom="'Bullet List'" class="ql-list" value="bullet"></button>
                      <button v-tooltip.bottom="'Numbered List'" class="ql-list" value="ordered"></button>
                    </span>
                  </template>
                </Editor>
              </div>
              <!-- Metodologia de Evaluacion -->
              <div class="flex flex-col border-2 border-dashed border-surface-200
                dark:border-surface-700 rounded p-4 w-full">
                <div class="flex flex-row justify-between items-center">
                  <div class="font-semibold text-xl">{{formOperatingPlanFirstTemplate.section_2_15_title}}</div>
                  <Button label="Guardar" icon="pi pi-save" iconPos="top"
                    @click="section_2_15_text.updateWithValidation"
                    :disabled="section_2_15_text.isSubmitting.value"/>
                </div>
                <Message severity="info" size="large" icon="pi pi-info-circle" class="mt-4 mb-4">
                  <div v-html="formOperatingPlanFirstTemplate.section_2_15_guide"></div>
                </Message>
                <Editor editorStyle="height: 320px" v-model="section_2_15_text.field.value"
                  v-bind="section_1_text.fieldProps" autofocus >
                  <template v-slot:toolbar>
                    <span class="ql-formats">
                      <button v-tooltip.bottom="'Bold'" class="ql-bold"></button>
                      <button v-tooltip.bottom="'Italic'" class="ql-italic"></button>
                      <button v-tooltip.bottom="'Underline'" class="ql-underline"></button>
                      <button v-tooltip.bottom="'Bullet List'" class="ql-list" value="bullet"></button>
                      <button v-tooltip.bottom="'Numbered List'" class="ql-list" value="ordered"></button>
                    </span>
                  </template>
                </Editor>
              </div>
            </div>
            <div class="flex pt-6 justify-between">
              <Button label="Back" severity="secondary" icon="pi pi-arrow-left"
                @click="activateCallback('3')" />
              <Button label="Next" icon="pi pi-arrow-right" iconPos="right"
                @click="activateCallback('5')" />
            </div>
          </StepPanel>
          <StepPanel v-slot="{ activateCallback }" value="5">
            <div class="flex flex-col w-full gap-4">
              <!-- Malla Curricular Tabla y Sumilla -->
              <div class="flex flex-col border-2 border-dashed border-surface-200
                dark:border-surface-700 rounded p-4 w-full">
                <div class="flex flex-row justify-between items-center">
                  <div class="font-semibold text-xl">{{formOperatingPlanFirstTemplate.section_2_16_title}}</div>
                  <Button label="Guardar" icon="pi pi-save" iconPos="top"
                    @click="section_2_16_text.updateWithValidation"
                    :disabled="section_2_16_text.isSubmitting.value"/>
                </div>
                <Message severity="info" size="large" icon="pi pi-info-circle" class="mt-4 mb-4">
                  <div v-html="formOperatingPlanFirstTemplate.section_2_16_guide"></div>
                </Message>
                <Editor editorStyle="height: 320px" v-model="section_2_16_text.field.value"
                  v-bind="section_2_16_text.fieldProps" autofocus >
                  <template v-slot:toolbar>
                    <span class="ql-formats">
                      <button v-tooltip.bottom="'Bold'" class="ql-bold"></button>
                      <button v-tooltip.bottom="'Italic'" class="ql-italic"></button>
                      <button v-tooltip.bottom="'Underline'" class="ql-underline"></button>
                      <button v-tooltip.bottom="'Bullet List'" class="ql-list" value="bullet"></button>
                      <button v-tooltip.bottom="'Numbered List'" class="ql-list" value="ordered"></button>
                    </span>
                  </template>
                </Editor>
              </div>
              <!-- Malla Curricular -->
              <div class="flex flex-col border-2 border-dashed border-surface-200
                dark:border-surface-700 rounded p-4 w-full">
                <div class="flex flex-row justify-between items-center">
                  <div class="font-semibold text-xl">{{formOperatingPlanFirstTemplate.section_2_16_1_title}}</div>
                  <Button label="Guardar" icon="pi pi-save" iconPos="top"
                    @click="section_1_text.updateWithValidation"
                    :disabled="section_1_text.isSubmitting.value"/>
                </div>
                <Message severity="info" size="large" icon="pi pi-info-circle" class="mt-4 mb-4">
                  <div v-html="formOperatingPlanFirstTemplate.section_1_guide"></div>
                </Message>
                <label for="name" class="block font-bold mt-4 mb-2">Subir Malla Curricular</label>
                <FileUpload ref="imporFileUploadRef" name="file"
                  :url="`http://localhost:8000/api/program/${unitId}/import`"
                  @before-send="beforeSend" @upload="upload"
                  :multiple="false" accept=".xlsx, application/vnd.openxmlformats-officedocument.spreadsheetml.sheet" :maxFileSize="1000000">
                  <template #empty>
                    <span>Drag and drop files to here to upload.</span>
                  </template>
                </FileUpload>
              </div>
              <!-- Sumillas -->
              <div class="flex flex-col border-2 border-dashed border-surface-200
                dark:border-surface-700 rounded p-4 w-full">
                <div class="flex flex-row justify-between items-center">
                  <div class="font-semibold text-xl">{{formOperatingPlanFirstTemplate.section_2_16_2_title}}</div>
                  <Button label="Guardar" icon="pi pi-save" iconPos="top"
                    @click="section_1_text.updateWithValidation"
                    :disabled="section_1_text.isSubmitting.value"/>
                </div>
                <Message severity="info" size="large" icon="pi pi-info-circle" class="mt-4 mb-4">
                  <div v-html="formOperatingPlanFirstTemplate.section_1_guide"></div>
                </Message>
                <ArraySumillaForm v-model="section_2_16_2_sumillas.field.value" />
              </div>
            </div>
            <div class="flex pt-6 justify-between">
              <Button label="Back" severity="secondary" icon="pi pi-arrow-left"
                @click="activateCallback('4')" />
              <Button label="Next" icon="pi pi-arrow-right" iconPos="right"
                @click="activateCallback('6')" />
            </div>
          </StepPanel>
          <StepPanel v-slot="{ activateCallback }" value="6">
            <div class="flex flex-col w-full gap-4">
              <!-- Denominacion del Programa de Maestria -->
              <div class="flex flex-col border-2 border-dashed border-surface-200
                dark:border-surface-700 rounded p-4 w-full">
                <div class="flex flex-row justify-between items-center">
                  <div class="font-semibold text-xl">{{formOperatingPlanFirstTemplate.section_3_title}}</div>
                  <Button label="Guardar" icon="pi pi-save" iconPos="top"
                    @click="section_1_text.updateWithValidation"
                    :disabled="section_1_text.isSubmitting.value"/>
                </div>
                <Message severity="info" size="large" icon="pi pi-info-circle" class="mt-4 mb-4">
                  <div v-html="formOperatingPlanFirstTemplate.section_3_guide"></div>
                </Message>
                <ArrayInput label="Lineas de Investigacion"
                  v-model="section_3_linea_investigaciones.field.value" />
                <ArrayLineaInvestigacionWithDocenteForm
                  v-model="section_3_linea_investigacion_with_docente.field.value" />
              </div>
            </div>
            <div class="pt-6">
              <Button label="Back" severity="secondary" icon="pi pi-arrow-left"
                @click="activateCallback('5')" />
            </div>
          </StepPanel>
        </StepPanels>
      </Stepper>
    </div>
    <!-- CreateOrUpdate -->
    <Dialog>
    </Dialog>
  </div>
</template>
