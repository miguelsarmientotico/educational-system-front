<script setup lang="ts">
import { onMounted, reactive, computed, ref, type Ref } from 'vue';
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
import ArrayCompetenciaAsignaturaForm from './components/operatingPlanFirstTemplate/ArrayCompetenciaAsignaturaForm.vue';
import ArrayEstudioForm from './components/operatingPlanFirstTemplate/ArrayEstudioForm.vue';
import ProgramaGradoForm from './components/operatingPlanFirstTemplate/ProgramaGradoForm.vue';
import ArrayPlanEstudioForm from './components/operatingPlanFirstTemplate/ArrayPlanEstudioForm.vue';
import ArrayEstrategiaForm from './components/operatingPlanFirstTemplate/ArrayEstrategiaForm.vue';
import ArraySumillaForm from './components/operatingPlanFirstTemplate/ArraySumillaForm.vue';
import ArrayInput from './components/operatingPlanFirstTemplate/ArrayInput.vue';
import ArrayLineaInvestigacionWithDocenteForm from './components/operatingPlanFirstTemplate/ArrayLineaInvestigacionWithDocenteForm.vue';
import { useToast, type FileUploadBeforeSendEvent, type FileUploadUploadEvent } from 'primevue';
import { useSessionStore } from '@/core/store/session';
import { useFetch } from '@vueuse/core';

const {
  loadOperatingPlanFirstTemplateData,
  createFieldWithAutoSave
} = useOperatingPlanFirstTemplateForm();

const toast = useToast();
const route = useRoute();
const sessionStore = useSessionStore();
const operatingPlanFirstTemplateService = useOperatingPlanFirstTemplateService();

// Route
const {operatingPlanId} = route.params;

// Values
const token = ref<string | undefined>();
const formOperatingPlanFirstTemplate = ref<Partial<OperatingPlanFirstTemplate>>({});

// Init
const load = ref(true);

onMounted(async() => {
  try{
    token.value = sessionStore.token;
    await loadOperatingPlanFirstTemplateData(operatingPlanId as unknown as number);
    formOperatingPlanFirstTemplate.value =
      operatingPlanFirstTemplateService.operatingPlanFirstTemplate;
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
const section_1_1_text = createFieldWithAutoSave('section_1_1_text',
  operatingPlanId as unknown as number);
const section_1_2_path = createFieldWithAutoSave('section_1_2_path',
  operatingPlanId as unknown as number);
const section_1_2_text = createFieldWithAutoSave('section_1_2_text',
  operatingPlanId as unknown as number);
const section_1_3_foda = createFieldWithAutoSave('section_1_3_foda',
  operatingPlanId as unknown as number);
const section_1_4_beneficios = createFieldWithAutoSave('section_1_4_beneficios',
  operatingPlanId as unknown as number);
const section_2_1_programa = createFieldWithAutoSave('section_2_1_programa',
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

const section_1_text_comparison = computed(() =>
  _.isEqual(formOperatingPlanFirstTemplate.value.section_1_text,
    section_1_text.field.value));
const section_1_1_text_comparison = computed(() =>
  _.isEqual(formOperatingPlanFirstTemplate.value.section_1_1_text,
    section_1_1_text.field.value));
const section_1_2_path_comparison = computed(() =>
  _.isEqual(formOperatingPlanFirstTemplate.value.section_1_2_path,
    section_1_2_path.field.value));
const section_1_2_text_comparison = computed(() =>
  _.isEqual(formOperatingPlanFirstTemplate.value.section_1_2_text,
    section_1_2_text.field.value));
const section_1_3_foda_comparison = computed(() =>
  _.isEqual(formOperatingPlanFirstTemplate.value.section_1_3_foda,
    section_1_3_foda.field.value));
const section_1_4_beneficios_comparison = computed(() =>
  _.isEqual(formOperatingPlanFirstTemplate.value.section_1_4_beneficios,
    section_1_4_beneficios.field.value));
const section_2_1_programa_comparison = computed(() =>
  _.isEqual(formOperatingPlanFirstTemplate.value.section_2_1_programa,
    section_2_1_programa.field.value));
const section_2_3_text_comparison = computed(() =>
  _.isEqual(formOperatingPlanFirstTemplate.value.section_2_3_text,
    section_2_3_text.field.value));
const section_2_4_text_comparison = computed(() =>
  _.isEqual(formOperatingPlanFirstTemplate.value.section_2_4_text,
    section_2_4_text.field.value));
const section_2_4_funcionamiento_list_comparison = computed(() =>
  _.isEqual(formOperatingPlanFirstTemplate.value.section_2_4_funcionamiento_list,
    section_2_4_funcionamiento_list.field.value));
const section_2_5_text_comparison = computed(() =>
  _.isEqual(formOperatingPlanFirstTemplate.value.section_2_5_text,
    section_2_5_text.field.value));
const section_2_6_objetivos_comparison = computed(() =>
  _.isEqual(formOperatingPlanFirstTemplate.value.section_2_6_objetivos,
    section_2_6_objetivos.field.value));
const section_2_7_competencias_comparison = computed(() =>
  _.isEqual(formOperatingPlanFirstTemplate.value.section_2_7_competencias,
    section_2_7_competencias.field.value));
const section_2_7_asignaturas_competencias_comparison = computed(() =>
  _.isEqual(formOperatingPlanFirstTemplate.value.section_2_7_asignaturas_competencias,
    section_2_7_asignaturas_competencias.field.value));
const section_2_8_text_comparison = computed(() =>
  _.isEqual(formOperatingPlanFirstTemplate.value.section_2_8_text,
    section_2_8_text.field.value));
const section_2_9_text_comparison = computed(() =>
  _.isEqual(formOperatingPlanFirstTemplate.value.section_2_9_text,
    section_2_9_text.field.value));
const section_2_10_text_comparison = computed(() =>
  _.isEqual(formOperatingPlanFirstTemplate.value.section_2_10_text,
    section_2_10_text.field.value));
const section_2_11_actualizacion_comparison = computed(() =>
  _.isEqual(formOperatingPlanFirstTemplate.value.section_2_11_actualizacion,
    section_2_11_actualizacion.field.value));
const section_2_12_denominacion_comparison = computed(() =>
  _.isEqual(formOperatingPlanFirstTemplate.value.section_2_12_denominacion,
    section_2_12_denominacion.field.value));
const section_2_12_plan_estudios_comparison = computed(() =>
  _.isEqual(formOperatingPlanFirstTemplate.value.section_2_12_plan_estudios,
    section_2_12_plan_estudios.field.value));
const section_2_13_text_comparison = computed(() =>
  _.isEqual(formOperatingPlanFirstTemplate.value.section_2_13_text,
    section_2_13_text.field.value));
const section_2_13_estrategias_comparison = computed(() =>
  _.isEqual(formOperatingPlanFirstTemplate.value.section_2_13_estrategias,
    section_2_13_estrategias.field.value));
const section_2_14_text_comparison = computed(() =>
  _.isEqual(formOperatingPlanFirstTemplate.value.section_2_14_text,
    section_2_14_text.field.value));
const section_2_15_text_comparison = computed(() =>
  _.isEqual(formOperatingPlanFirstTemplate.value.section_2_15_text,
    section_2_15_text.field.value));
const section_2_16_text_comparison = computed(() =>
  _.isEqual(formOperatingPlanFirstTemplate.value.section_2_16_text,
    section_2_16_text.field.value));
const section_2_16_1_path_comparison = computed(() =>
  _.isEqual(formOperatingPlanFirstTemplate.value.section_2_16_1_path,
    section_2_16_1_path.field.value));
const section_2_16_2_sumillas_comparison = computed(() =>
  _.isEqual(formOperatingPlanFirstTemplate.value.section_2_16_2_sumillas,
    section_2_16_2_sumillas.field.value));
const section_3_linea_investigaciones_comparison = computed(() =>
  _.isEqual(formOperatingPlanFirstTemplate.value.section_3_linea_investigaciones,
    section_3_linea_investigaciones.field.value));
const section_3_linea_investigacion_with_docente_comparison = computed(() =>
  _.isEqual(formOperatingPlanFirstTemplate.value.section_3_linea_investigacion_with_docente,
    section_3_linea_investigacion_with_docente.field.value));

/**
  * Metodos
  */
// Upload Before
function beforeSend(event: FileUploadBeforeSendEvent) {
  event.xhr.setRequestHeader('Authorization', `Bearer ${token.value}`);
  event.xhr.setRequestHeader('X-Requested-With', 'XMLHttpRequest');
}
// Upload Organigrama
const organigramaPath = ref<string | undefined>();
const uploadOrganigrama = (event: FileUploadUploadEvent) => {
  const response = JSON.parse(event.xhr.response);
  organigramaPath.value = response.code;
  toast.add({ severity: 'info', summary: 'Success', detail: 'File Uploaded', life: 3000 });
};
const sendUploadOrganigrama = async (code: string | undefined, callback: () => void) => {
  if (code) {
    await useFetch(`http://localhost:8000/api/upload-file/${code}`, {
      async beforeFetch({ url, options, cancel}) {
        options.headers = {
          ...options.headers,
          Authorization: `Bearer ${token.value}`,
        }
        return {
          options,
        }
      },
    }).get();
    section_1_2_path.field.value = organigramaPath.value;
    callback();
  }
}
const downloadOrganigrama = async () => {
  if (section_1_2_path.field.value !== '') {
    const authWindow = window.open('', '_blank');
    if (!authWindow) {
      toast.add({ severity: 'error', summary: 'Error', detail: 'Popup blocked. Please allow popups for this site.' });
      return;
    }
    fetch(`http://localhost:8000/api/download/${section_1_2_path.field.value}`, {
      method: "GET",
      headers: {
        'Authorization': `Bearer ${token.value}`,
      }
    })
    .then(response => {
      if (!response.ok) throw new Error('Failed to load file');
      const contentDisposition = response.headers;
      console.log(contentDisposition);
      return response.blob();
    })
    .then(blob => {
      const blobUrl = URL.createObjectURL(blob);
      authWindow.location.href = blobUrl;
    })
    .catch(error => {
      console.error('Error:', error);
      authWindow.close();
      toast.add({ severity: 'error', summary: 'Error', detail: 'Failed to open file' });
    });
  }
}
// Upload Malla Curricular
const mallaCurricularPath = ref<string | undefined>();
const uploadMallaCurricular = (event: FileUploadUploadEvent) => {
  const response = JSON.parse(event.xhr.response);
  mallaCurricularPath.value = response.code;
  toast.add({ severity: 'info', summary: 'Success', detail: 'File Uploaded', life: 3000 });
};
const sendUploadMallaCurricular = async (code: string | undefined, callback: () => void) => {
  if (code) {
    await useFetch(`http://localhost:8000/api/upload-file/${code}`, {
      async beforeFetch({ url, options, cancel}) {
        options.headers = {
          ...options.headers,
          Authorization: `Bearer ${token.value}`,
        }
        return {
          options,
        }
      },
    }).get();
    section_2_16_1_path.field.value = mallaCurricularPath.value;
    callback();
  }
}
const downloadMallaCurricular = async () => {
  if (section_2_16_1_path.field.value !== '') {
    const authWindow = window.open('', '_blank');
    if (!authWindow) {
      toast.add({ severity: 'error', summary: 'Error', detail: 'Popup blocked. Please allow popups for this site.' });
      return;
    }
    fetch(`http://localhost:8000/api/download/${section_2_16_1_path.field.value}`, {
      method: "GET",
      headers: {
        'Authorization': `Bearer ${token.value}`,
      }
    })
    .then(response => {
      if (!response.ok) throw new Error('Failed to load file');
      const contentDisposition = response.headers;
      console.log(contentDisposition);
      return response.blob();
    })
    .then(blob => {
      const blobUrl = URL.createObjectURL(blob);
      authWindow.location.href = blobUrl;
    })
    .catch(error => {
      console.error('Error:', error);
      authWindow.close();
      toast.add({ severity: 'error', summary: 'Error', detail: 'Failed to open file' });
    });
  }
}

</script>
<template>
  <div v-if="!load">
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
                  <div class="flex flex-col space-y-2">
                    <div class="font-semibold text-xl">{{formOperatingPlanFirstTemplate.section_1_title}}</div>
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
                  <div class="flex flex-col space-y-2">
                    <div class="font-semibold text-xl">{{formOperatingPlanFirstTemplate.section_1_1_title}}</div>
                    <Tag
                      v-if="section_1_1_text_comparison"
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
                  <div class="flex flex-col space-y-2">
                    <div class="font-semibold text-xl">{{formOperatingPlanFirstTemplate.section_1_2_title}}</div>
                    <Tag
                      v-if="section_1_2_text_comparison"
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
                <Divider />
                <div class="flex flex-row justify-between items-center mb-4">
                  <div class="flex flex-col space-y-2">
                    <div class="font-semibold text-xl">
                      Subir Organigrama
                    </div>
                    <Tag
                      v-if="section_1_2_path_comparison"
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
                    @click="()=>sendUploadOrganigrama(organigramaPath, section_1_2_path.updateWithValidation)"
                    :disabled="section_1_2_path.isSubmitting.value"/>
                </div>
                <div class="flex flex-row space-x-1 w-full items-center">
                  <div class="flex-1">
                    <FileUpload name="file"
                      :url="`http://localhost:8000/api/upload`"
                      @before-send="beforeSend" @upload="uploadOrganigrama"
                      :multiple="false" accept="image/*" :maxFileSize="1000000"
                    >
                      <template #empty>
                        <span>Arrastre y suelte archivos aquí para cargarlos.</span>
                      </template>
                    </FileUpload>
                  </div>
                  <Button
                    @click="downloadOrganigrama"
                    v-if="section_1_2_path.field.value !== ''" label="Descargar" class="w-24 h-12">
                  </Button>
                </div>
              </div>
              <!-- Analisis Situacional -->
              <div class="flex flex-col border-2 border-dashed border-surface-200
                dark:border-surface-700 rounded p-4 w-full">
                <div class="flex flex-row justify-between items-center">
                  <div class="flex flex-col space-y-2">
                    <div class="font-semibold text-xl">{{formOperatingPlanFirstTemplate.section_1_3_title}}</div>
                    <Tag
                      v-if="section_1_3_foda_comparison"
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
                  <div class="flex flex-col space-y-2">
                    <div class="font-semibold text-xl">{{formOperatingPlanFirstTemplate.section_1_4_title}}</div>
                    <Tag
                      v-if="section_1_4_beneficios_comparison"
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
                  <div class="flex flex-col space-y-2">
                    <div class="font-semibold text-xl">{{formOperatingPlanFirstTemplate.section_2_1_title}}</div>
                    <Tag
                      v-if="section_2_1_programa_comparison"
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
                  <div class="flex flex-col space-y-2">
                    <div class="font-semibold text-xl">{{formOperatingPlanFirstTemplate.section_2_2_title}}</div>
                    <Tag
                      v-if="section_1_1_text_comparison"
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
                  <div v-html="formOperatingPlanFirstTemplate.section_2_2_guide"></div>
                </Message>
              </div>
              <!-- Resolucion de Creacion y fecha de creacion del programa -->
              <div class="flex flex-col border-2 border-dashed border-surface-200
                dark:border-surface-700 rounded p-4 w-full">
                <div class="flex flex-row justify-between items-center">
                  <div class="flex flex-col space-y-2">
                    <div class="font-semibold text-xl">{{formOperatingPlanFirstTemplate.section_2_3_title}}</div>
                    <Tag
                      v-if="section_2_3_text_comparison"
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
                  <div class="flex flex-col space-y-2">
                    <div class="font-semibold text-xl">
                      {{formOperatingPlanFirstTemplate.section_2_4_title}} (Descripcion)
                    </div>
                    <Tag
                      v-if="section_2_4_text_comparison"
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
                  <div class="flex flex-col space-y-2">
                    <div class="font-semibold text-xl">
                      {{formOperatingPlanFirstTemplate.section_2_4_title}} (Cuadro Comparativo)
                    </div>
                    <Tag
                      v-if="section_2_4_funcionamiento_list_comparison"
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
                    @click="section_2_4_funcionamiento_list.updateWithValidation"
                    :disabled="section_2_4_funcionamiento_list.isSubmitting.value"/>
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
                  <div class="flex flex-col space-y-2">
                    <div class="font-semibold text-xl">{{formOperatingPlanFirstTemplate.section_2_5_title}}</div>
                    <Tag
                      v-if="section_2_5_text_comparison"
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
                  <div class="flex flex-col space-y-2">
                    <div class="font-semibold text-xl">{{formOperatingPlanFirstTemplate.section_2_6_title}}</div>
                    <Tag
                      v-if="section_2_6_objetivos_comparison"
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
                  <div class="flex flex-col space-y-2">
                    <div class="font-semibold text-xl">{{formOperatingPlanFirstTemplate.section_2_7_title}}</div>
                    <Tag
                      v-if="section_2_7_competencias_comparison"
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
                    @click="section_2_7_competencias.updateWithValidation"
                    :disabled="section_2_7_competencias.isSubmitting.value"/>
                </div>
                <Message severity="info" size="large" icon="pi pi-info-circle" class="mt-4 mb-4">
                  <div v-html="formOperatingPlanFirstTemplate.section_2_7_guide"></div>
                </Message>
                <ArrayCompetenciaForm v-model="section_2_7_competencias.field.value" />
                <Divider />
                <div class="flex flex-row justify-between items-center">
                  <div class="flex flex-col space-y-2">
                    <div class="font-semibold text-xl">
                      {{formOperatingPlanFirstTemplate.section_2_7_title}} - Asignaturas
                    </div>
                    <Tag
                      v-if="section_2_7_asignaturas_competencias"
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
                    @click="section_2_7_asignaturas_competencias.updateWithValidation"
                    :disabled="section_2_7_asignaturas_competencias.isSubmitting.value"/>
                </div>
                <Message severity="info" size="large" icon="pi pi-info-circle" class="mt-4 mb-4">
                  <div v-html="formOperatingPlanFirstTemplate.section_2_7_guide"></div>
                </Message>
                <ArrayCompetenciaAsignaturaForm v-model="section_2_7_asignaturas_competencias.field.value" />
              </div>
              <!-- Perfil del Egresado/Graduado -->
              <div class="flex flex-col border-2 border-dashed border-surface-200
                dark:border-surface-700 rounded p-4 w-full">
                <div class="flex flex-row justify-between items-center">
                  <div class="flex flex-col space-y-2">
                    <div class="font-semibold text-xl">{{formOperatingPlanFirstTemplate.section_2_8_title}}</div>
                    <Tag
                      v-if="section_2_8_text_comparison"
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
                  <div class="flex flex-col space-y-2">
                    <div class="font-semibold text-xl">{{formOperatingPlanFirstTemplate.section_2_9_title}}</div>
                    <Tag
                      v-if="section_2_9_text_comparison"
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
                  <div class="flex flex-col space-y-2">
                    <div class="font-semibold text-xl">{{formOperatingPlanFirstTemplate.section_2_10_title}}</div>
                    <Tag
                      v-if="section_2_10_text_comparison"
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
                  <div class="flex flex-col space-y-2">
                    <div class="font-semibold text-xl">{{formOperatingPlanFirstTemplate.section_2_11_title}}</div>
                    <Tag
                      v-if="section_2_11_actualizacion_comparison"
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
                    @click="section_2_11_actualizacion.updateWithValidation"
                    :disabled="section_2_11_actualizacion.isSubmitting.value"/>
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
                  <div class="flex flex-col space-y-2">
                    <div class="font-semibold text-xl">{{formOperatingPlanFirstTemplate.section_2_12_title}}</div>
                    <Tag
                      v-if="section_2_12_denominacion_comparison"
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
                    @click="section_2_12_denominacion.updateWithValidation"
                    :disabled="section_2_12_denominacion.isSubmitting.value"/>
                </div>
                <Message severity="info" size="large" icon="pi pi-info-circle" class="mt-4 mb-4">
                  <div v-html="formOperatingPlanFirstTemplate.section_2_12_guide"></div>
                </Message>
                <ProgramaGradoForm v-model="section_2_12_denominacion.field.value" />
                <Divider />
                <div class="flex flex-row justify-between items-center">
                  <div class="flex flex-col space-y-2">
                    <div class="font-semibold text-xl">
                      {{formOperatingPlanFirstTemplate.section_2_12_title}} - Detalles
                    </div>
                    <Tag
                      v-if="section_2_12_plan_estudios"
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
                    @click="section_2_12_plan_estudios.updateWithValidation"
                    :disabled="section_2_12_plan_estudios.isSubmitting.value"/>
                </div>
                <ArrayPlanEstudioForm v-model="section_2_12_plan_estudios.field.value" />
              </div>
              <!-- Estrategias de Ensenanza y Aprendizaje -->
              <div class="flex flex-col border-2 border-dashed border-surface-200
                dark:border-surface-700 rounded p-4 w-full">
                <div class="flex flex-row justify-between items-center">
                  <div class="flex flex-col space-y-2">
                    <div class="font-semibold text-xl">{{formOperatingPlanFirstTemplate.section_2_13_title}}</div>
                    <Tag
                      v-if="section_2_13_estrategias_comparison"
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
                    @click="section_2_13_estrategias.updateWithValidation"
                    :disabled="section_2_13_estrategias.isSubmitting.value"/>
                </div>
                <Message severity="info" size="large" icon="pi pi-info-circle" class="mt-4 mb-4">
                  <div v-html="formOperatingPlanFirstTemplate.section_2_13_guide"></div>
                </Message>
                <ArrayEstrategiaForm v-model="section_2_13_estrategias.field.value" />
              </div>
              <!-- Metodos de Ensenanza -->
              <div class="flex flex-col border-2 border-dashed border-surface-200
                dark:border-surface-700 rounded p-4 w-full">
                <div class="flex flex-row justify-between items-center">
                  <div class="flex flex-col space-y-2">
                    <div class="font-semibold text-xl">{{formOperatingPlanFirstTemplate.section_2_14_title}}</div>
                    <Tag
                      v-if="section_2_14_text_comparison"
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
                    @click="section_2_14_text.updateWithValidation"
                    :disabled="section_2_14_text.isSubmitting.value"/>
                </div>
                <Message severity="info" size="large" icon="pi pi-info-circle" class="mt-4 mb-4">
                  <div v-html="formOperatingPlanFirstTemplate.section_2_14_guide"></div>
                </Message>
                <Editor editorStyle="height: 320px" v-model="section_2_14_text.field.value"
                  v-bind="section_2_14_text.fieldProps" autofocus >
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
                  <div class="flex flex-col space-y-2">
                    <div class="font-semibold text-xl">{{formOperatingPlanFirstTemplate.section_2_15_title}}</div>
                    <Tag
                      v-if="section_2_15_text_comparison"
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
                    @click="section_2_15_text.updateWithValidation"
                    :disabled="section_2_15_text.isSubmitting.value"/>
                </div>
                <Message severity="info" size="large" icon="pi pi-info-circle" class="mt-4 mb-4">
                  <div v-html="formOperatingPlanFirstTemplate.section_2_15_guide"></div>
                </Message>
                <Editor editorStyle="height: 320px" v-model="section_2_15_text.field.value"
                  v-bind="section_2_15_text.fieldProps" autofocus >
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
                  <div class="flex flex-col space-y-2">
                    <div class="font-semibold text-xl">{{formOperatingPlanFirstTemplate.section_2_16_title}}</div>
                    <Tag
                      v-if="section_2_16_text_comparison"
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
                  <div class="flex flex-col space-y-2">
                    <div class="font-semibold text-xl">{{formOperatingPlanFirstTemplate.section_2_16_1_title}}</div>
                    <Tag
                      v-if="section_2_16_1_path_comparison"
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
                    @click="()=>sendUploadMallaCurricular(mallaCurricularPath, section_2_16_1_path.updateWithValidation)"
                    :disabled="section_2_16_1_path.isSubmitting.value"/>
                </div>
                <label for="name" class="block font-bold mt-4 mb-2">Subir Malla Curricular</label>
                <div class="flex flex-row space-x-1 w-full items-center">
                  <div class="flex-1">
                    <FileUpload name="file"
                      :url="`http://localhost:8000/api/upload`"
                      @before-send="beforeSend" @upload="uploadMallaCurricular"
                      :multiple="false" accept="image/*" :maxFileSize="1000000"
                    >
                      <template #empty>
                        <span>Arrastre y suelte archivos aquí para cargarlos.</span>
                      </template>
                    </FileUpload>
                  </div>
                  <Button
                    @click="downloadMallaCurricular"
                    v-if="section_2_16_1_path.field.value !== ''" label="Descargar" class="w-24 h-12">
                  </Button>
                </div>
              </div>
              <!-- Sumillas -->
              <div class="flex flex-col border-2 border-dashed border-surface-200
                dark:border-surface-700 rounded p-4 w-full">
                <div class="flex flex-row justify-between items-center">
                  <div class="flex flex-col space-y-2">
                    <div class="font-semibold text-xl">{{formOperatingPlanFirstTemplate.section_2_16_2_title}}</div>
                    <Tag
                      v-if="section_2_16_2_sumillas_comparison"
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
                    @click="section_2_16_2_sumillas.updateWithValidation"
                    :disabled="section_2_16_2_sumillas.isSubmitting.value"/>
                </div>
                <Message severity="info" size="large" icon="pi pi-info-circle" class="mt-4 mb-4">
                  <div v-html="formOperatingPlanFirstTemplate.section_2_16_2_guide"></div>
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
                  <div class="flex flex-col space-y-2">
                    <div class="font-semibold text-xl">{{formOperatingPlanFirstTemplate.section_3_title}}</div>
                    <Tag
                      v-if="section_3_linea_investigaciones_comparison"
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
                    @click="section_3_linea_investigaciones.updateWithValidation"
                    :disabled="section_3_linea_investigaciones.isSubmitting.value"/>
                </div>
                <Message severity="info" size="large" icon="pi pi-info-circle" class="mt-4 mb-4">
                  <div v-html="formOperatingPlanFirstTemplate.section_3_guide"></div>
                </Message>
                <ArrayInput
                  v-model="section_3_linea_investigaciones.field.value" />
                <Divider />
                <div class="flex flex-row justify-between items-center">
                  <div class="flex flex-col space-y-2">
                    <div class="font-semibold text-xl">Lineas de Investigacion con Docentes</div>
                    <Tag
                      v-if="section_3_linea_investigacion_with_docente_comparison"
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
                    @click="section_3_linea_investigacion_with_docente.updateWithValidation"
                    :disabled="section_3_linea_investigacion_with_docente.isSubmitting.value"/>
                </div>
                <Message severity="info" size="large" icon="pi pi-info-circle" class="mt-4 mb-4">
                  Docentes, Asignacion de Perfil Docente y Linea de Investigacion
                </Message>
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
