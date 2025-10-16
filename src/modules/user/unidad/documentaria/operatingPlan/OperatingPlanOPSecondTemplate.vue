<script setup lang="ts">
import { computed, onMounted, ref } from 'vue';
import * as _ from 'lodash';
import { useRoute } from 'vue-router';
import type { OperatingPlanSecondTemplate } from '@/core/models/OperatingPlanSecondTemplate';
import { useOperatingPlanSecondTemplateService } from '@/core/services/operatingPlanSecondTemplate-service';
import { useOperatingPlanSecondTemplateForm } from './composables/useOperatingPlanSecondTemplateForm';
import ArrayTemplate from './components/operatingPlanSecondTemplate/ArrayTemplate.vue';
import ArrayEstudianteSemestreForm from './components/operatingPlanSecondTemplate/ArrayEstudianteSemestreForm.vue';
import ArrayFlujoIngresoForm from './components/operatingPlanSecondTemplate/ArrayFlujoIngresoForm.vue';
import ArrayFlujoEgresoForm from './components/operatingPlanSecondTemplate/ArrayFlujoEgresoForm.vue';
import ArrayDistribucionIngresoForm from './components/operatingPlanSecondTemplate/ArrayDistribucionIngresoForm.vue';
import ArrayNecesidadAulaForm from './components/operatingPlanSecondTemplate/ArrayNecesidadAulaForm.vue';
import ArrayRatioSemestreForm from './components/operatingPlanSecondTemplate/ArrayRatioSemestreForm.vue';
import ArrayAmbienteForm from './components/operatingPlanSecondTemplate/ArrayAmbienteForm.vue';
import ArrayAmbienteDestinadoForm from './components/operatingPlanSecondTemplate/ArrayAmbienteDestinadoForm.vue';
import ArrayPerfilDocenteForm from './components/operatingPlanSecondTemplate/ArrayPerfilDocenteForm.vue';
import ArrayRequerimientoForm from './components/operatingPlanSecondTemplate/ArrayRequerimientoForm.vue';
import { useToast } from 'primevue';

const {
  loadOperatingPlanSecondTemplateData,
  createFieldWithAutoSave
} = useOperatingPlanSecondTemplateForm();

const toast = useToast();
const route = useRoute();
const operatingPlanSecondTemplateService = useOperatingPlanSecondTemplateService();

// Route
const {operatingPlanId} = route.params;

// Values
const formOperatingPlanSecondTemplate = ref<Partial<OperatingPlanSecondTemplate>>({});

// Init
const load = ref(true);

onMounted(async() => {
  try{
    await loadOperatingPlanSecondTemplateData(operatingPlanId as unknown as number);
    formOperatingPlanSecondTemplate.value =
      operatingPlanSecondTemplateService.operatingPlanSecondTemplate;
  }
  catch (error) {
    console.log(error);
  }
  finally {
    load.value = false
  }
});

// Fields
const section_1_text = createFieldWithAutoSave('section_1_text',
  operatingPlanId as unknown as number);
const section_2_text = createFieldWithAutoSave('section_2_text',
  operatingPlanId as unknown as number);
const section_3_text = createFieldWithAutoSave('section_3_text',
  operatingPlanId as unknown as number);
const section_4_1_text = createFieldWithAutoSave('section_4_1_text',
  operatingPlanId as unknown as number);
const section_4_2_text = createFieldWithAutoSave('section_4_2_text',
  operatingPlanId as unknown as number);
const section_4_2_estudiantes_semestre = createFieldWithAutoSave('section_4_2_estudiantes_semestre',
  operatingPlanId as unknown as number);
const section_4_2_flujo_ingresos = createFieldWithAutoSave('section_4_2_flujo_ingresos',
  operatingPlanId as unknown as number);
const section_4_2_flujo_egresos = createFieldWithAutoSave('section_4_2_flujo_egresos',
  operatingPlanId as unknown as number);
const section_4_2_distribucion_ingresos = createFieldWithAutoSave('section_4_2_distribucion_ingresos',
  operatingPlanId as unknown as number);
const section_5_necesidades_aula = createFieldWithAutoSave('section_5_necesidades_aula',
  operatingPlanId as unknown as number);
const section_5_ratio_estudiantes = createFieldWithAutoSave('section_5_ratio_estudiantes',
  operatingPlanId as unknown as number);
const section_5_ambientes = createFieldWithAutoSave('section_5_ambientes',
  operatingPlanId as unknown as number);
const section_5_ambientes_destinados = createFieldWithAutoSave('section_5_ambientes_destinados',
  operatingPlanId as unknown as number);
const section_6_listado_docentes = createFieldWithAutoSave('section_6_listado_docentes',
  operatingPlanId as unknown as number);
const section_6_requerimientos = createFieldWithAutoSave('section_6_requerimientos',
  operatingPlanId as unknown as number);

const section_1_text_comparison = computed(() =>
_.isEqual(formOperatingPlanSecondTemplate.value.section_1_text,
section_1_text.field.value));
const section_2_text_comparison = computed(() =>
_.isEqual(formOperatingPlanSecondTemplate.value.section_2_text,
section_2_text.field.value));
const section_3_text_comparison = computed(() =>
_.isEqual(formOperatingPlanSecondTemplate.value.section_3_text,
section_3_text.field.value));
const section_4_1_text_comparison = computed(() =>
_.isEqual(formOperatingPlanSecondTemplate.value.section_4_1_text,
section_4_1_text.field.value));
const section_4_2_text_comparison = computed(() =>
_.isEqual(formOperatingPlanSecondTemplate.value.section_4_2_text,
section_4_2_text.field.value));
const section_4_2_estudiantes_semestre_comparison = computed(() =>
_.isEqual(formOperatingPlanSecondTemplate.value.section_4_2_estudiantes_semestre,
section_4_2_estudiantes_semestre.field.value));
const section_4_2_flujo_ingresos_comparison = computed(() =>
_.isEqual(formOperatingPlanSecondTemplate.value.section_4_2_flujo_ingresos,
section_4_2_flujo_ingresos.field.value));
const section_4_2_flujo_egresos_comparison = computed(() =>
_.isEqual(formOperatingPlanSecondTemplate.value.section_4_2_flujo_egresos,
section_4_2_flujo_egresos.field.value));
const section_4_2_distribucion_ingresos_comparison = computed(() =>
_.isEqual(formOperatingPlanSecondTemplate.value.section_4_2_distribucion_ingresos,
section_4_2_distribucion_ingresos.field.value));
const section_5_necesidades_aula_comparison = computed(() =>
_.isEqual(formOperatingPlanSecondTemplate.value.section_5_necesidades_aula,
section_5_necesidades_aula.field.value));
const section_5_ratio_estudiantes_comparison = computed(() =>
_.isEqual(formOperatingPlanSecondTemplate.value.section_5_ratio_estudiantes,
section_5_ratio_estudiantes.field.value));
const section_5_ambientes_comparison = computed(() =>
_.isEqual(formOperatingPlanSecondTemplate.value.section_5_ambientes,
section_5_ambientes.field.value));
const section_5_ambientes_destinados_comparison = computed(() =>
_.isEqual(formOperatingPlanSecondTemplate.value.section_5_ambientes_destinados,
section_5_ambientes_destinados.field.value));
const section_6_listado_docentes_comparison = computed(() =>
_.isEqual(formOperatingPlanSecondTemplate.value.section_6_listado_docentes,
section_6_listado_docentes.field.value));
const section_6_requerimientos_comparison = computed(() =>
_.isEqual(formOperatingPlanSecondTemplate.value.section_6_requerimientos,
section_6_requerimientos.field.value));

</script>
<template>
  <div v-if="!load">
    <div class="card">
      <div class="font-semibold text-xl mb-4">Plan de Funcionamiento</div>
      <Stepper value="1">
        <StepList>
          <Step value="1">Presentacion</Step>
          <Step value="2">Plan de Financiamiento Economico</Step>
          <Step value="3">Infraestructura y Equipamiento</Step>
          <Step value="4">Verificacion Personal Docente</Step>
        </StepList>
        <StepPanels>
          <StepPanel v-slot="{ activateCallback }" value="1">
            <div class="flex flex-col w-full gap-4">
              <!-- Perfil Postulante -->
              <div class="flex flex-col border-2 border-dashed border-surface-200
                dark:border-surface-700 rounded p-4 w-full">
                <div class="flex flex-row justify-between items-center">
                  <div class="flex flex-col space-y-2">
                    <div class="font-semibold text-xl">{{formOperatingPlanSecondTemplate.section_1_title}}</div>
                    <Tag
                      v-if="section_1_text_comparison"
                      class="w-36 max-w-36 min-w-36"
                      icon="pi pi-check" severity="success" value="Guardado">
                    </Tag>
                    <Tag
                      v-else
                      class="w-36 max-w-36 min-w-36"
                      icon="pi pi-exclamation-triangle" severity="warn" value="Modificado"
                    ></Tag>
                  </div>
                  <Button label="Guardar" icon="pi pi-save" iconPos="top"
                    @click="section_1_text.updateWithValidation"
                    :disabled="section_1_text.isSubmitting.value"/>
                </div>
                <Message severity="info" size="large" icon="pi pi-info-circle" class="mt-4 mb-4">
                  <div v-html="formOperatingPlanSecondTemplate.section_1_guide"></div>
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
              <!-- Informes e Inscripciones -->
              <div class="flex flex-col border-2 border-dashed border-surface-200
                dark:border-surface-700 rounded p-4 w-full">
                <div class="flex flex-row justify-between items-center">
                  <div class="flex flex-col space-y-2">
                    <div class="font-semibold text-xl">{{formOperatingPlanSecondTemplate.section_2_title}}</div>
                    <Tag
                      v-if="section_2_text_comparison"
                      class="w-36 max-w-36 min-w-36"
                      icon="pi pi-check" severity="success" value="Guardado">
                    </Tag>
                    <Tag
                      v-else
                      class="w-36 max-w-36 min-w-36"
                      icon="pi pi-exclamation-triangle" severity="warn" value="Modificado"
                    ></Tag>
                  </div>
                  <Button label="Guardar" icon="pi pi-save" iconPos="top"
                    @click="section_2_text.updateWithValidation"
                    :disabled="section_2_text.isSubmitting.value"/>
                </div>
                <Message severity="info" size="large" icon="pi pi-info-circle" class="mt-4 mb-4">
                  <div v-html="formOperatingPlanSecondTemplate.section_2_guide"></div>
                </Message>
                <Editor editorStyle="height: 320px" v-model="section_2_text.field.value"
                  v-bind="section_2_text.fieldProps" autofocus >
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
              <!-- Evaluacion en el Proceso de Seleccion -->
              <div class="flex flex-col border-2 border-dashed border-surface-200
                dark:border-surface-700 rounded p-4 w-full">
                <div class="flex flex-row justify-between items-center">
                  <div class="flex flex-col space-y-2">
                    <div class="font-semibold text-xl">{{formOperatingPlanSecondTemplate.section_3_title}}</div>
                    <Tag
                      v-if="section_3_text_comparison"
                      class="w-36 max-w-36 min-w-36"
                      icon="pi pi-check" severity="success" value="Guardado">
                    </Tag>
                    <Tag
                      v-else
                      class="w-36 max-w-36 min-w-36"
                      icon="pi pi-exclamation-triangle" severity="warn" value="Modificado"
                    ></Tag>
                  </div>
                  <Button label="Guardar" icon="pi pi-save" iconPos="top"
                    @click="section_3_text.updateWithValidation"
                    :disabled="section_3_text.isSubmitting.value"/>
                </div>
                <Message severity="info" size="large" icon="pi pi-info-circle" class="mt-4 mb-4">
                  <div v-html="formOperatingPlanSecondTemplate.section_3_guide"></div>
                </Message>
                <Editor editorStyle="height: 320px" v-model="section_3_text.field.value"
                  v-bind="section_3_text.fieldProps" autofocus >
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
              <!-- Justificacion y necesidad del Programa y Modalidad -->
              <div class="flex flex-col border-2 border-dashed border-surface-200
                dark:border-surface-700 rounded p-4 w-full">
                <div class="flex flex-row justify-between items-center">
                  <div class="flex flex-col space-y-2">
                    <div class="font-semibold text-xl">{{formOperatingPlanSecondTemplate.section_4_1_title}}</div>
                    <Tag
                      v-if="section_4_1_text_comparison"
                      class="w-36 max-w-36 min-w-36"
                      icon="pi pi-check" severity="success" value="Guardado">
                    </Tag>
                    <Tag
                      v-else
                      class="w-36 max-w-36 min-w-36"
                      icon="pi pi-exclamation-triangle" severity="warn" value="Modificado"
                    ></Tag>
                  </div>
                  <Button label="Guardar" icon="pi pi-save" iconPos="top"
                    @click="section_4_1_text.updateWithValidation"
                    :disabled="section_4_1_text.isSubmitting.value"/>
                </div>
                <Message severity="info" size="large" icon="pi pi-info-circle" class="mt-4 mb-4">
                  <div v-html="formOperatingPlanSecondTemplate.section_4_1_guide"></div>
                </Message>
                <Editor editorStyle="height: 320px" v-model="section_4_1_text.field.value"
                  v-bind="section_4_1_text.fieldProps" autofocus >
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
              <!-- Plan de Financiamiento Economico -->
              <div class="flex flex-col border-2 border-dashed border-surface-200
                dark:border-surface-700 rounded p-4 w-full">
                <div class="flex flex-row justify-between items-center">
                  <div class="flex flex-col space-y-2">
                    <div class="font-semibold text-xl">{{formOperatingPlanSecondTemplate.section_4_2_title}}</div>
                    <Tag
                      v-if="section_4_2_text_comparison"
                      class="w-36 max-w-36 min-w-36"
                      icon="pi pi-check" severity="success" value="Guardado">
                    </Tag>
                    <Tag
                      v-else
                      class="w-36 max-w-36 min-w-36"
                      icon="pi pi-exclamation-triangle" severity="warn" value="Modificado"
                    ></Tag>
                  </div>
                  <Button label="Guardar" icon="pi pi-save" iconPos="top"
                    @click="section_4_2_text.updateWithValidation"
                    :disabled="section_4_2_text.isSubmitting.value"/>
                </div>
                <Message severity="info" size="large" icon="pi pi-info-circle" class="mt-4 mb-4">
                  <div v-html="formOperatingPlanSecondTemplate.section_4_2_guide"></div>
                </Message>
                <Editor editorStyle="height: 320px" v-model="section_4_2_text.field.value"
                  v-bind="section_4_2_text.fieldProps" autofocus >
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
              <!-- Resumen Estudiantes por Semestre -->
              <div class="flex flex-col border-2 border-dashed border-surface-200
                dark:border-surface-700 rounded p-4 w-full">
                <div class="flex flex-row justify-between items-center">
                  <div class="flex flex-col space-y-2">
                    <div class="font-semibold text-xl">Resumen Estudiantes por Semestre</div>
                    <Tag
                      v-if="section_4_2_estudiantes_semestre_comparison"
                      class="w-36 max-w-36 min-w-36"
                      icon="pi pi-check" severity="success" value="Guardado">
                    </Tag>
                    <Tag
                      v-else
                      class="w-36 max-w-36 min-w-36"
                      icon="pi pi-exclamation-triangle" severity="warn" value="Modificado"
                    ></Tag>
                  </div>
                  <Button label="Guardar" icon="pi pi-save" iconPos="top"
                    @click="section_4_2_estudiantes_semestre.updateWithValidation"
                    :disabled="section_4_2_estudiantes_semestre.isSubmitting.value"/>
                </div>
                <Message severity="info" size="large" icon="pi pi-info-circle" class="mt-4 mb-4">
                  Complete el Resumen de Estudiantes por Semestre
                </Message>
                <ArrayEstudianteSemestreForm
                  v-model="section_4_2_estudiantes_semestre.field.value"
                  v-bind="section_4_2_estudiantes_semestre.fieldProps"
                />
              </div>
              <!-- Flujo de Ingresos -->
              <div class="flex flex-col border-2 border-dashed border-surface-200
                dark:border-surface-700 rounded p-4 w-full">
                <div class="flex flex-row justify-between items-center">
                  <div class="flex flex-col space-y-2">
                    <div class="font-semibold text-xl">Flujo de Ingresos</div>
                    <Tag
                      v-if="section_4_2_flujo_ingresos_comparison"
                      class="w-36 max-w-36 min-w-36"
                      icon="pi pi-check" severity="success" value="Guardado">
                    </Tag>
                    <Tag
                      v-else
                      class="w-36 max-w-36 min-w-36"
                      icon="pi pi-exclamation-triangle" severity="warn" value="Modificado"
                    ></Tag>
                  </div>
                  <Button label="Guardar" icon="pi pi-save" iconPos="top"
                    @click="section_4_2_flujo_ingresos.updateWithValidation"
                    :disabled="section_4_2_flujo_ingresos.isSubmitting.value"/>
                </div>
                <Message severity="info" size="large" icon="pi pi-info-circle" class="mt-4 mb-4">
                  Complete el Flujo de Ingresos
                </Message>
                <ArrayFlujoIngresoForm
                  v-model="section_4_2_flujo_ingresos.field.value"
                  v-bind="section_4_2_flujo_ingresos.fieldProps"
                />
              </div>
              <!-- Flujo de Egresos -->
              <div class="flex flex-col border-2 border-dashed border-surface-200
                dark:border-surface-700 rounded p-4 w-full">
                <div class="flex flex-row justify-between items-center">
                  <div class="flex flex-col space-y-2">
                    <div class="font-semibold text-xl">Flujo de Egresos</div>
                    <Tag
                      v-if="section_4_2_flujo_egresos_comparison"
                      class="w-36 max-w-36 min-w-36"
                      icon="pi pi-check" severity="success" value="Guardado">
                    </Tag>
                    <Tag
                      v-else
                      class="w-36 max-w-36 min-w-36"
                      icon="pi pi-exclamation-triangle" severity="warn" value="Modificado"
                    ></Tag>
                  </div>
                  <Button label="Guardar" icon="pi pi-save" iconPos="top"
                    @click="section_4_2_flujo_egresos.updateWithValidation"
                    :disabled="section_4_2_flujo_egresos.isSubmitting.value"/>
                </div>
                <Message severity="info" size="large" icon="pi pi-info-circle" class="mt-4 mb-4">
                  Complete el Flujo de Ingresos
                </Message>
                <ArrayFlujoEgresoForm
                  v-model="section_4_2_flujo_egresos.field.value"
                  v-bind="section_4_2_flujo_egresos.fieldProps"
                />
              </div>
              <!-- Distribucion de Ingresos -->
              <div class="flex flex-col border-2 border-dashed border-surface-200
                dark:border-surface-700 rounded p-4 w-full">
                <div class="flex flex-row justify-between items-center">
                  <div class="flex flex-col space-y-2">
                    <div class="font-semibold text-xl">Distribucion de Ingresos</div>
                    <Tag
                      v-if="section_4_2_distribucion_ingresos_comparison"
                      class="w-36 max-w-36 min-w-36"
                      icon="pi pi-check" severity="success" value="Guardado">
                    </Tag>
                    <Tag
                      v-else
                      class="w-36 max-w-36 min-w-36"
                      icon="pi pi-exclamation-triangle" severity="warn" value="Modificado"
                    ></Tag>
                  </div>
                  <Button label="Guardar" icon="pi pi-save" iconPos="top"
                    @click="section_4_2_distribucion_ingresos.updateWithValidation"
                    :disabled="section_4_2_distribucion_ingresos.isSubmitting.value"/>
                </div>
                <Message severity="info" size="large" icon="pi pi-info-circle" class="mt-4 mb-4">
                  Complete la Distribucion de Ingresos
                </Message>
                <ArrayDistribucionIngresoForm
                  v-model="section_4_2_distribucion_ingresos.field.value"
                  v-bind="section_4_2_distribucion_ingresos.fieldProps"
                />
              </div>
            </div>
            <div class="flex pt-6 justify-between">
              <Button label="Back" severity="secondary" icon="pi pi-arrow-left" @click="activateCallback('1')" />
              <Button label="Next" icon="pi pi-arrow-right" iconPos="right" @click="activateCallback('3')" />
            </div>
          </StepPanel>
          <StepPanel v-slot="{ activateCallback }" value="3">
            <div class="flex flex-col w-full gap-4">
              <!-- Necesidad de Aula -->
              <div class="flex flex-col border-2 border-dashed border-surface-200
                dark:border-surface-700 rounded p-4 w-full">
                <div class="flex flex-row justify-between items-center">
                  <div class="flex flex-col space-y-2">
                    <div class="font-semibold text-xl">Necesida de Aula</div>
                    <Tag
                      v-if="section_5_necesidades_aula_comparison"
                      class="w-36 max-w-36 min-w-36"
                      icon="pi pi-check" severity="success" value="Guardado">
                    </Tag>
                    <Tag
                      v-else
                      class="w-36 max-w-36 min-w-36"
                      icon="pi pi-exclamation-triangle" severity="warn" value="Modificado"
                    ></Tag>
                  </div>
                  <Button label="Guardar" icon="pi pi-save" iconPos="top"
                    @click="section_5_necesidades_aula.updateWithValidation"
                    :disabled="section_5_necesidades_aula.isSubmitting.value"/>
                </div>
                <Message severity="info" size="large" icon="pi pi-info-circle" class="mt-4 mb-4">
                  Complete la Necesidad del Aula
                </Message>
                <ArrayNecesidadAulaForm
                  v-model="section_5_necesidades_aula.field.value"
                  v-bind="section_5_necesidades_aula.fieldProps"
                />
              </div>
              <!-- Ratio Estudiantes -->
              <div class="flex flex-col border-2 border-dashed border-surface-200
                dark:border-surface-700 rounded p-4 w-full">
                <div class="flex flex-row justify-between items-center">
                  <div class="flex flex-col space-y-2">
                    <div class="font-semibold text-xl">Ratio Estudiantes</div>
                    <Tag
                      v-if="section_5_ratio_estudiantes_comparison"
                      class="w-36 max-w-36 min-w-36"
                      icon="pi pi-check" severity="success" value="Guardado">
                    </Tag>
                    <Tag
                      v-else
                      class="w-36 max-w-36 min-w-36"
                      icon="pi pi-exclamation-triangle" severity="warn" value="Modificado"
                    ></Tag>
                  </div>
                  <Button label="Guardar" icon="pi pi-save" iconPos="top"
                    @click="section_5_ratio_estudiantes.updateWithValidation"
                    :disabled="section_5_ratio_estudiantes.isSubmitting.value"/>
                </div>
                <Message severity="info" size="large" icon="pi pi-info-circle" class="mt-4 mb-4">
                  Complete la Necesidad del Aula
                </Message>
                <ArrayRatioSemestreForm
                  v-model="section_5_ratio_estudiantes.field.value"
                  v-bind="section_5_ratio_estudiantes.fieldProps"
                />
              </div>
              <!-- Ambientes a utilizar -->
              <div class="flex flex-col border-2 border-dashed border-surface-200
                dark:border-surface-700 rounded p-4 w-full">
                <div class="flex flex-row justify-between items-center">
                  <div class="flex flex-col space-y-2">
                    <div class="font-semibold text-xl">Ambientes a utilizar</div>
                    <Tag
                      v-if="section_5_ambientes_comparison"
                      class="w-36 max-w-36 min-w-36"
                      icon="pi pi-check" severity="success" value="Guardado">
                    </Tag>
                    <Tag
                      v-else
                      class="w-36 max-w-36 min-w-36"
                      icon="pi pi-exclamation-triangle" severity="warn" value="Modificado"
                    ></Tag>
                  </div>
                  <Button label="Guardar" icon="pi pi-save" iconPos="top"
                    @click="section_5_ambientes.updateWithValidation"
                    :disabled="section_5_ambientes.isSubmitting.value"/>
                </div>
                <Message severity="info" size="large" icon="pi pi-info-circle" class="mt-4 mb-4">
                  Complete la Necesidad del Aula
                </Message>
                <ArrayAmbienteForm
                  v-model="section_5_ambientes.field.value"
                  v-bind="section_5_ambientes.fieldProps"
                />
              </div>
              <!-- Ambientes destinados por el uso del Programa -->
              <div class="flex flex-col border-2 border-dashed border-surface-200
                dark:border-surface-700 rounded p-4 w-full">
                <div class="flex flex-row justify-between items-center">
                  <div class="flex flex-col space-y-2">
                    <div class="font-semibold text-xl">Ambientes Destinados para el uso del Programa</div>
                    <Tag
                      v-if="section_5_ambientes_destinados_comparison"
                      class="w-36 max-w-36 min-w-36"
                      icon="pi pi-check" severity="success" value="Guardado">
                    </Tag>
                    <Tag
                      v-else
                      class="w-36 max-w-36 min-w-36"
                      icon="pi pi-exclamation-triangle" severity="warn" value="Modificado"
                    ></Tag>
                  </div>
                  <Button label="Guardar" icon="pi pi-save" iconPos="top"
                    @click="section_5_ambientes_destinados.updateWithValidation"
                    :disabled="section_5_ambientes_destinados.isSubmitting.value"/>
                </div>
                <Message severity="info" size="large" icon="pi pi-info-circle" class="mt-4 mb-4">
                  Complete la Necesidad del Aula
                </Message>
                <ArrayAmbienteDestinadoForm
                  v-model="section_5_ambientes_destinados.field.value"
                  v-bind="section_5_ambientes_destinados.fieldProps"
                />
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
              <!-- Listado de Docentes -->
              <div class="flex flex-col border-2 border-dashed border-surface-200
                dark:border-surface-700 rounded p-4 w-full">
                <div class="flex flex-row justify-between items-center">
                  <div class="flex flex-col space-y-2">
                    <div class="font-semibold text-xl">Listado de Docentes</div>
                    <Tag
                      v-if="section_6_listado_docentes_comparison"
                      class="w-36 max-w-36 min-w-36"
                      icon="pi pi-check" severity="success" value="Guardado">
                    </Tag>
                    <Tag
                      v-else
                      class="w-36 max-w-36 min-w-36"
                      icon="pi pi-exclamation-triangle" severity="warn" value="Modificado"
                    ></Tag>
                  </div>
                  <Button label="Guardar" icon="pi pi-save" iconPos="top"
                    @click="section_6_listado_docentes.updateWithValidation"
                    :disabled="section_6_listado_docentes.isSubmitting.value"/>
                </div>
                <Message severity="info" size="large" icon="pi pi-info-circle" class="mt-4 mb-4">
                  Complete la Necesidad del Aula
                </Message>
                <ArrayPerfilDocenteForm
                  v-model="section_6_listado_docentes.field.value"
                  v-bind="section_6_listado_docentes.fieldProps"
                />
              </div>
              <!-- Requerimientos -->
              <div class="flex flex-col border-2 border-dashed border-surface-200
                dark:border-surface-700 rounded p-4 w-full">
                <div class="flex flex-row justify-between items-center">
                  <div class="flex flex-col space-y-2">
                    <div class="font-semibold text-xl">Requerimietnos</div>
                    <Tag
                      v-if="section_6_requerimientos_comparison"
                      class="w-36 max-w-36 min-w-36"
                      icon="pi pi-check" severity="success" value="Guardado">
                    </Tag>
                    <Tag
                      v-else
                      class="w-36 max-w-36 min-w-36"
                      icon="pi pi-exclamation-triangle" severity="warn" value="Modificado"
                    ></Tag>
                  </div>
                  <Button label="Guardar" icon="pi pi-save" iconPos="top"
                    @click="section_6_requerimientos.updateWithValidation"
                    :disabled="section_6_requerimientos.isSubmitting.value"/>
                </div>
                <Message severity="info" size="large" icon="pi pi-info-circle" class="mt-4 mb-4">
                  Complete la Necesidad del Aula
                </Message>
                <ArrayRequerimientoForm
                  v-model="section_6_requerimientos.field.value"
                  v-bind="section_6_requerimientos.fieldProps"
                />
              </div>
            </div>
            <div class="flex pt-6 justify-between">
              <Button label="Back" severity="secondary" icon="pi pi-arrow-left"
                @click="activateCallback('3')" />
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
