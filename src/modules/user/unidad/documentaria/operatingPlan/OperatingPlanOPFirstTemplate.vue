<script setup lang="ts">
import { onMounted, ref } from 'vue';
import * as _ from 'lodash';
import { useRoute } from 'vue-router';
import type { OperatingPlanFirstTemplate } from '@/core/models/OperatingPlanFirstTemplate';
import { useOperatingPlanFirstTemplateService } from '@/core/services/operatingPlanFirstTemplate-service';
import { useOperatingPlanFirstTemplateForm } from './composables/useOperatingPlanFirstTemplateForm';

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
const section_1_3_foda_fortalezas = createFieldWithAutoSave('section_1_3_foda.fortalezas',
operatingPlanId as unknown as number);
const section_1_3_foda_oportunidades = createFieldWithAutoSave('section_1_3_foda.oportunidades',
operatingPlanId as unknown as number);
const section_1_3_foda_debilidades = createFieldWithAutoSave('section_1_3_foda.debilidades',
operatingPlanId as unknown as number);
const section_1_3_foda_amenazas = createFieldWithAutoSave('section_1_3_foda.amenazas',
operatingPlanId as unknown as number);
const section_1_4_beneficios_personal = createFieldWithAutoSave('section_1_4_beneficios.personal',
operatingPlanId as unknown as number);
const section_1_4_beneficios_laboral = createFieldWithAutoSave('section_1_4_beneficios.laboral',
operatingPlanId as unknown as number);
const section_1_4_beneficios_formacionDocente = createFieldWithAutoSave('section_1_4_beneficios.formacionDocente',
operatingPlanId as unknown as number);
const section_2_1_programa_codigo = createFieldWithAutoSave('section_2_1_programa.codigo',
operatingPlanId as unknown as number);
const section_2_1_programa_nombre = createFieldWithAutoSave('section_2_1_programa.nombre',
operatingPlanId as unknown as number);
const section_2_1_programa_facultad = createFieldWithAutoSave('section_2_1_programa.facultad',
operatingPlanId as unknown as number);
const section_2_1_programa_local = createFieldWithAutoSave('section_2_1_programa.local',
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
const section_2_6_objetivos_objetivosGenerales = createFieldWithAutoSave('section_2_6_objetivos.objetivosGenerales',
operatingPlanId as unknown as number);
const section_2_6_objetivos_objetivosEspecificos = createFieldWithAutoSave('section_2_6_objetivos.objetivosEspecificos',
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
const section_2_11_path = createFieldWithAutoSave('section_2_11_path',
operatingPlanId as unknown as number);
const section_2_12_denominacion_nombrePrograma = createFieldWithAutoSave('section_2_12_denominacion.nombrePrograma',
operatingPlanId as unknown as number);
const section_2_12_denominacion_denominacionGrado = createFieldWithAutoSave('section_2_12_denominacion.denominacionGrado',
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
              </div>
              <!-- Analisis Situacional -->
              <div class="flex flex-col border-2 border-dashed border-surface-200
                dark:border-surface-700 rounded p-4 w-full">
                <div class="flex flex-row justify-between items-center">
                  <div class="font-semibold text-xl">{{formOperatingPlanFirstTemplate.section_1_3_title}}</div>
                  <Button label="Guardar" icon="pi pi-save" iconPos="top"
                    @click="section_1_text.updateWithValidation"
                    :disabled="section_1_text.isSubmitting.value"/>
                </div>
                <Message severity="info" size="large" icon="pi pi-info-circle" class="mt-4 mb-4">
                  <div v-html="formOperatingPlanFirstTemplate.section_1_guide"></div>
                </Message>
                <Editor editorStyle="height: 320px" v-model="section_1_text.field.value"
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
              <!-- Beneficios de Optar por la Maestria -->
              <div class="flex flex-col border-2 border-dashed border-surface-200
                dark:border-surface-700 rounded p-4 w-full">
                <div class="flex flex-row justify-between items-center">
                  <div class="font-semibold text-xl">{{formOperatingPlanFirstTemplate.section_1_4_title}}</div>
                  <Button label="Guardar" icon="pi pi-save" iconPos="top"
                    @click="section_1_text.updateWithValidation"
                    :disabled="section_1_text.isSubmitting.value"/>
                </div>
                <Message severity="info" size="large" icon="pi pi-info-circle" class="mt-4 mb-4">
                  <div v-html="formOperatingPlanFirstTemplate.section_1_guide"></div>
                </Message>
                <Editor editorStyle="height: 320px" v-model="section_1_text.field.value"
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
                    @click="section_1_text.updateWithValidation"
                    :disabled="section_1_text.isSubmitting.value"/>
                </div>
                <Message severity="info" size="large" icon="pi pi-info-circle" class="mt-4 mb-4">
                  <div v-html="formOperatingPlanFirstTemplate.section_1_guide"></div>
                </Message>
                <Editor editorStyle="height: 320px" v-model="section_1_text.field.value"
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
                  <div v-html="formOperatingPlanFirstTemplate.section_1_guide"></div>
                </Message>
                <Editor editorStyle="height: 320px" v-model="section_1_text.field.value"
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
                  <div class="font-semibold text-xl">{{formOperatingPlanFirstTemplate.section_2_4_title}}</div>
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
              <!-- Denominacion del Programa de Maestria -->
              <div class="flex flex-col border-2 border-dashed border-surface-200
                dark:border-surface-700 rounded p-4 w-full">
                <div class="flex flex-row justify-between items-center">
                  <div class="font-semibold text-xl">{{formOperatingPlanFirstTemplate.section_2_6_title}}</div>
                  <Button label="Guardar" icon="pi pi-save" iconPos="top"
                    @click="section_1_text.updateWithValidation"
                    :disabled="section_1_text.isSubmitting.value"/>
                </div>
                <Message severity="info" size="large" icon="pi pi-info-circle" class="mt-4 mb-4">
                  <div v-html="formOperatingPlanFirstTemplate.section_1_guide"></div>
                </Message>
                <Editor editorStyle="height: 320px" v-model="section_1_text.field.value"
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
              <!-- Denominacion del Grado -->
              <div class="flex flex-col border-2 border-dashed border-surface-200
                dark:border-surface-700 rounded p-4 w-full">
                <div class="flex flex-row justify-between items-center">
                  <div class="font-semibold text-xl">{{formOperatingPlanFirstTemplate.section_2_7_title}}</div>
                  <Button label="Guardar" icon="pi pi-save" iconPos="top"
                    @click="section_1_text.updateWithValidation"
                    :disabled="section_1_text.isSubmitting.value"/>
                </div>
                <Message severity="info" size="large" icon="pi pi-info-circle" class="mt-4 mb-4">
                  <div v-html="formOperatingPlanFirstTemplate.section_1_guide"></div>
                </Message>
                <Editor editorStyle="height: 320px" v-model="section_1_text.field.value"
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
              <!-- Resolucion de Creacion y fecha de creacion del programa -->
              <div class="flex flex-col border-2 border-dashed border-surface-200
                dark:border-surface-700 rounded p-4 w-full">
                <div class="flex flex-row justify-between items-center">
                  <div class="font-semibold text-xl">{{formOperatingPlanFirstTemplate.section_2_8_title}}</div>
                  <Button label="Guardar" icon="pi pi-save" iconPos="top"
                    @click="section_1_text.updateWithValidation"
                    :disabled="section_1_text.isSubmitting.value"/>
                </div>
                <Message severity="info" size="large" icon="pi pi-info-circle" class="mt-4 mb-4">
                  <div v-html="formOperatingPlanFirstTemplate.section_1_guide"></div>
                </Message>
                <Editor editorStyle="height: 320px" v-model="section_1_text.field.value"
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
              <!-- Funcionamiento -->
              <div class="flex flex-col border-2 border-dashed border-surface-200
                dark:border-surface-700 rounded p-4 w-full">
                <div class="flex flex-row justify-between items-center">
                  <div class="font-semibold text-xl">{{formOperatingPlanFirstTemplate.section_2_9_title}}</div>
                  <Button label="Guardar" icon="pi pi-save" iconPos="top"
                    @click="section_1_text.updateWithValidation"
                    :disabled="section_1_text.isSubmitting.value"/>
                </div>
                <Message severity="info" size="large" icon="pi pi-info-circle" class="mt-4 mb-4">
                  <div v-html="formOperatingPlanFirstTemplate.section_1_guide"></div>
                </Message>
                <Editor editorStyle="height: 320px" v-model="section_1_text.field.value"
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
              <!-- Modalidad de Estudios -->
              <div class="flex flex-col border-2 border-dashed border-surface-200
                dark:border-surface-700 rounded p-4 w-full">
                <div class="flex flex-row justify-between items-center">
                  <div class="font-semibold text-xl">{{formOperatingPlanFirstTemplate.section_2_10_title}}</div>
                  <Button label="Guardar" icon="pi pi-save" iconPos="top"
                    @click="section_1_text.updateWithValidation"
                    :disabled="section_1_text.isSubmitting.value"/>
                </div>
                <Message severity="info" size="large" icon="pi pi-info-circle" class="mt-4 mb-4">
                  <div v-html="formOperatingPlanFirstTemplate.section_1_guide"></div>
                </Message>
                <Editor editorStyle="height: 320px" v-model="section_1_text.field.value"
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
                @click="activateCallback('2')" />
              <Button label="Next" icon="pi pi-arrow-right" iconPos="right"
                @click="activateCallback('4')" />
            </div>
          </StepPanel>
          <StepPanel v-slot="{ activateCallback }" value="4">
            <div class="flex flex-col w-full gap-4">
              <!-- Denominacion del Programa de Maestria -->
              <div class="flex flex-col border-2 border-dashed border-surface-200
                dark:border-surface-700 rounded p-4 w-full">
                <div class="flex flex-row justify-between items-center">
                  <div class="font-semibold text-xl">{{formOperatingPlanFirstTemplate.section_2_11_title}}</div>
                  <Button label="Guardar" icon="pi pi-save" iconPos="top"
                    @click="section_1_text.updateWithValidation"
                    :disabled="section_1_text.isSubmitting.value"/>
                </div>
                <Message severity="info" size="large" icon="pi pi-info-circle" class="mt-4 mb-4">
                  <div v-html="formOperatingPlanFirstTemplate.section_1_guide"></div>
                </Message>
                <Editor editorStyle="height: 320px" v-model="section_1_text.field.value"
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
              <!-- Denominacion del Grado -->
              <div class="flex flex-col border-2 border-dashed border-surface-200
                dark:border-surface-700 rounded p-4 w-full">
                <div class="flex flex-row justify-between items-center">
                  <div class="font-semibold text-xl">{{formOperatingPlanFirstTemplate.section_2_12_title}}</div>
                  <Button label="Guardar" icon="pi pi-save" iconPos="top"
                    @click="section_1_text.updateWithValidation"
                    :disabled="section_1_text.isSubmitting.value"/>
                </div>
                <Message severity="info" size="large" icon="pi pi-info-circle" class="mt-4 mb-4">
                  <div v-html="formOperatingPlanFirstTemplate.section_1_guide"></div>
                </Message>
                <Editor editorStyle="height: 320px" v-model="section_1_text.field.value"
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
              <!-- Resolucion de Creacion y fecha de creacion del programa -->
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
                <Editor editorStyle="height: 320px" v-model="section_1_text.field.value"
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
              <!-- Funcionamiento -->
              <div class="flex flex-col border-2 border-dashed border-surface-200
                dark:border-surface-700 rounded p-4 w-full">
                <div class="flex flex-row justify-between items-center">
                  <div class="font-semibold text-xl">{{formOperatingPlanFirstTemplate.section_2_14_title}}</div>
                  <Button label="Guardar" icon="pi pi-save" iconPos="top"
                    @click="section_1_text.updateWithValidation"
                    :disabled="section_1_text.isSubmitting.value"/>
                </div>
                <Message severity="info" size="large" icon="pi pi-info-circle" class="mt-4 mb-4">
                  <div v-html="formOperatingPlanFirstTemplate.section_1_guide"></div>
                </Message>
                <Editor editorStyle="height: 320px" v-model="section_1_text.field.value"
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
              <!-- Modalidad de Estudios -->
              <div class="flex flex-col border-2 border-dashed border-surface-200
                dark:border-surface-700 rounded p-4 w-full">
                <div class="flex flex-row justify-between items-center">
                  <div class="font-semibold text-xl">{{formOperatingPlanFirstTemplate.section_2_15_title}}</div>
                  <Button label="Guardar" icon="pi pi-save" iconPos="top"
                    @click="section_1_text.updateWithValidation"
                    :disabled="section_1_text.isSubmitting.value"/>
                </div>
                <Message severity="info" size="large" icon="pi pi-info-circle" class="mt-4 mb-4">
                  <div v-html="formOperatingPlanFirstTemplate.section_1_guide"></div>
                </Message>
                <Editor editorStyle="height: 320px" v-model="section_1_text.field.value"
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
              <!-- Denominacion del Programa de Maestria -->
              <div class="flex flex-col border-2 border-dashed border-surface-200
                dark:border-surface-700 rounded p-4 w-full">
                <div class="flex flex-row justify-between items-center">
                  <div class="font-semibold text-xl">{{formOperatingPlanFirstTemplate.section_2_16_title}}</div>
                  <Button label="Guardar" icon="pi pi-save" iconPos="top"
                    @click="section_1_text.updateWithValidation"
                    :disabled="section_1_text.isSubmitting.value"/>
                </div>
                <Message severity="info" size="large" icon="pi pi-info-circle" class="mt-4 mb-4">
                  <div v-html="formOperatingPlanFirstTemplate.section_1_guide"></div>
                </Message>
                <Editor editorStyle="height: 320px" v-model="section_1_text.field.value"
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
              <!-- Denominacion del Grado -->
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
                <Editor editorStyle="height: 320px" v-model="section_1_text.field.value"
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
              <!-- Resolucion de Creacion y fecha de creacion del programa -->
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
                <Editor editorStyle="height: 320px" v-model="section_1_text.field.value"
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
                  <div v-html="formOperatingPlanFirstTemplate.section_1_guide"></div>
                </Message>
                <Editor editorStyle="height: 320px" v-model="section_1_text.field.value"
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
