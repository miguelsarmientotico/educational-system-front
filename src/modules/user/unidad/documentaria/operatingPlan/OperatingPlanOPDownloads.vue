<script setup lang="ts">
import { onMounted, reactive, computed, ref, type Ref } from 'vue';
import * as _ from 'lodash';
import { useRoute } from 'vue-router';
import type { OperatingPlanFirstTemplate } from '@/core/models/OperatingPlanFirstTemplate';
import type { OperatingPlanSecondTemplate } from '@/core/models/OperatingPlanSecondTemplate';
import { useOperatingPlanFirstTemplateService } from '@/core/services/operatingPlanFirstTemplate-service';
import { useOperatingPlanFirstTemplateForm } from './composables/useOperatingPlanFirstTemplateForm';
import { useOperatingPlanSecondTemplateService } from '@/core/services/operatingPlanSecondTemplate-service';
import { useOperatingPlanSecondTemplateForm } from './composables/useOperatingPlanSecondTemplateForm';
import FodaForm from './components/operatingPlanDownload/FodaForm.vue';
import BeneficiosForm from './components/operatingPlanDownload/BeneficiosForm.vue';
import ProgramaForm from './components/operatingPlanDownload/ProgramaForm.vue';
import ArrayFuncionamientoForm from './components/operatingPlanDownload/ArrayFuncionamientoForm.vue';
import ObjetivosForm from './components/operatingPlanDownload/ObjetivosForm.vue';
import ArrayCompetenciaForm from './components/operatingPlanDownload/ArrayCompetenciaForm.vue';
import ArrayCompetenciaAsignaturaForm from './components/operatingPlanDownload/ArrayCompetenciaAsignaturaForm.vue';
import ArrayEstudioForm from './components/operatingPlanDownload/ArrayEstudioForm.vue';
import ProgramaGradoForm from './components/operatingPlanDownload/ProgramaGradoForm.vue';
import ArrayPlanEstudioForm from './components/operatingPlanDownload/ArrayPlanEstudioForm.vue';
import ArrayEstrategiaForm from './components/operatingPlanDownload/ArrayEstrategiaForm.vue';
import ArraySumillaForm from './components/operatingPlanDownload/ArraySumillaForm.vue';
import ArrayInput from './components/operatingPlanDownload/ArrayInput.vue';
import ArrayLineaInvestigacionWithDocenteForm from './components/operatingPlanDownload/ArrayLineaInvestigacionWithDocenteForm.vue';
import ArrayTemplate from './components/operatingPlanDownload/ArrayTemplate.vue';
import ArrayEstudianteSemestreForm from './components/operatingPlanDownload/ArrayEstudianteSemestreForm.vue';
import ArrayFlujoIngresoForm from './components/operatingPlanDownload/ArrayFlujoIngresoForm.vue';
import ArrayFlujoEgresoForm from './components/operatingPlanDownload/ArrayFlujoEgresoForm.vue';
import ArrayDistribucionIngresoForm from './components/operatingPlanDownload/ArrayDistribucionIngresoForm.vue';
import ArrayNecesidadAulaForm from './components/operatingPlanDownload/ArrayNecesidadAulaForm.vue';
import ArrayRatioSemestreForm from './components/operatingPlanDownload/ArrayRatioSemestreForm.vue';
import ArrayAmbienteForm from './components/operatingPlanDownload/ArrayAmbienteForm.vue';
import ArrayAmbienteDestinadoForm from './components/operatingPlanDownload/ArrayAmbienteDestinadoForm.vue';
import ArrayPerfilDocenteForm from './components/operatingPlanDownload/ArrayPerfilDocenteForm.vue';
import ArrayRequerimientoForm from './components/operatingPlanDownload/ArrayRequerimientoForm.vue';
import { useToast, type FileUploadBeforeSendEvent, type FileUploadUploadEvent } from 'primevue';
import { useSessionStore } from '@/core/store/session';
import { useFetch } from '@vueuse/core';

const {
  loadOperatingPlanFirstTemplateData,
  createFieldWithAutoSave
} = useOperatingPlanFirstTemplateForm();

const {
  loadOperatingPlanSecondTemplateData,
  //createFieldWithAutoSave
} = useOperatingPlanSecondTemplateForm();

const toast = useToast();
const route = useRoute();
const sessionStore = useSessionStore();
const operatingPlanFirstTemplateService = useOperatingPlanFirstTemplateService();
const operatingPlanSecondTemplateService = useOperatingPlanSecondTemplateService();

// Route
const {operatingPlanId} = route.params;

// Values
const token = ref<string | undefined>();
const formOperatingPlanFirstTemplate = ref<Partial<OperatingPlanFirstTemplate>>({});
const formOperatingPlanSecondTemplate = ref<Partial<OperatingPlanSecondTemplate>>({});

// Init
const load = ref(true);

onMounted(async() => {
  try{
    token.value = sessionStore.token;
    await loadOperatingPlanFirstTemplateData(operatingPlanId as unknown as number);
    formOperatingPlanFirstTemplate.value =
      operatingPlanFirstTemplateService.operatingPlanFirstTemplate;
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
const downloadMallaCurricular = async () => {
  if (formOperatingPlanFirstTemplate.value.section_2_16_1_path !== '') {
    const authWindow = window.open('', '_blank');
    if (!authWindow) {
      toast.add({ severity: 'error', summary: 'Error', detail: 'Popup blocked. Please allow popups for this site.' });
      return;
    }
    fetch(`http://localhost:8000/api/download/${formOperatingPlanFirstTemplate.value.section_2_16_1_path}`, {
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
          <Step value="1">Plan de Funcionamiento</Step>
          <Step value="2">Proceso de Admision</Step>
        </StepList>
        <StepPanels>
          <StepPanel v-slot="{ activateCallback }" value="1">
            <div class="flex flex-col w-full gap-4">
              <!-- Presentacion -->
              <div class="flex flex-col border-2 border-dashed border-surface-200
                dark:border-surface-700 rounded p-4 w-full space-y-2">
                <div class="font-semibold text-xl">{{formOperatingPlanFirstTemplate.section_1_title}}</div>
                <div class="p-4 border-2 rounded-2xl border-dotted border-surface-400 break-words">
                  <div v-html="formOperatingPlanFirstTemplate.section_1_text"></div>
                </div>
              </div>
              <!-- Base Legal -->
              <div class="flex flex-col border-2 border-dashed border-surface-200
                dark:border-surface-700 rounded p-4 w-full space-y-2">
                <div class="font-semibold text-xl">{{formOperatingPlanFirstTemplate.section_1_1_title}}</div>
                <div class="p-4 border-2 rounded-2xl border-dotted border-surface-400 break-words">
                  <div v-html="formOperatingPlanFirstTemplate.section_1_1_text"></div>
                </div>
              </div>
              <!-- Organigrama -->
              <div class="flex flex-col border-2 border-dashed border-surface-200
                dark:border-surface-700 rounded p-4 w-full space-y-2">
                <div class="font-semibold text-xl">{{formOperatingPlanFirstTemplate.section_1_2_title}}</div>
                <div class="block font-bold mt-2 mb-2">Descripcion Organigrama</div>
                <div class="p-4 border-2 rounded-2xl border-dotted border-surface-400 break-words">
                  <div v-html="formOperatingPlanFirstTemplate.section_1_2_text"></div>
                </div>
                <Divider />
                <div class="block font-bold mt-2 mb-2">Archivo Organigrama</div>
                <div class="flex flex-row space-x-1 w-full items-center">
                  <Button
                    @click="downloadOrganigrama"
                    v-if="formOperatingPlanFirstTemplate.section_1_2_path !== ''" label="Descargar" class="w-24 h-12">
                  </Button>
                </div>
              </div>
              <!-- Analisis Situacional -->
              <div class="flex flex-col border-2 border-dashed border-surface-200
                dark:border-surface-700 rounded p-4 w-full space-y-2">
                <div class="font-semibold text-xl">{{formOperatingPlanFirstTemplate.section_1_3_title}}</div>
                <FodaForm v-model="formOperatingPlanFirstTemplate.section_1_3_foda" />
              </div>
              <!-- Beneficios de Optar por la Maestria -->
              <div class="flex flex-col border-2 border-dashed border-surface-200
                dark:border-surface-700 rounded p-4 w-full space-y-2">
                <div class="font-semibold text-xl">{{formOperatingPlanFirstTemplate.section_1_4_title}}</div>
                <BeneficiosForm v-model="formOperatingPlanFirstTemplate.section_1_4_beneficios" />
              </div>
              <!-- Denominacion del Programa de Maestria -->
              <div class="flex flex-col border-2 border-dashed border-surface-200
                dark:border-surface-700 rounded p-4 w-full space-y-2">
                <div class="font-semibold text-xl">{{formOperatingPlanFirstTemplate.section_2_1_title}}</div>
                <ProgramaForm v-model="formOperatingPlanFirstTemplate.section_2_1_programa" />
              </div>
              <!-- Denominacion del Grado -->
              <div class="flex flex-col border-2 border-dashed border-surface-200
                dark:border-surface-700 rounded p-4 w-full space-y-2">
                <div class="font-semibold text-xl">{{formOperatingPlanFirstTemplate.section_2_2_title}}</div>
                <div class="p-4 border-2 rounded-2xl border-dotted border-surface-400 break-words">
                  <div v-html="formOperatingPlanFirstTemplate.section_1_text"></div>
                </div>
              </div>
              <!-- Resolucion de Creacion y fecha de creacion del programa -->
              <div class="flex flex-col border-2 border-dashed border-surface-200
                dark:border-surface-700 rounded p-4 w-full space-y-2">
                <div class="font-semibold text-xl">{{formOperatingPlanFirstTemplate.section_2_3_title}}</div>
                <div class="p-4 border-2 rounded-2xl border-dotted border-surface-400 break-words">
                  <div v-html="formOperatingPlanFirstTemplate.section_2_3_text"></div>
                </div>
              </div>
              <!-- Funcionamiento -->
              <div class="flex flex-col border-2 border-dashed border-surface-200
                dark:border-surface-700 rounded p-4 w-full space-y-2">
                <div class="flex flex-row justify-between items-center">
                  <div class="flex flex-col space-y-2">
                    <div class="font-semibold text-xl">
                      {{formOperatingPlanFirstTemplate.section_2_4_title}} (Descripcion)
                    </div>
                  </div>
                </div>
                <Divider />
                <div class="flex flex-row justify-between items-center">
                  <div class="flex flex-col space-y-2">
                    <div class="font-semibold text-xl">
                      {{formOperatingPlanFirstTemplate.section_2_4_title}} (Cuadro Comparativo)
                    </div>
                  </div>
                </div>
                <ArrayFuncionamientoForm
                  v-model="formOperatingPlanFirstTemplate.section_2_4_funcionamiento_list!" />
              </div>
              <!-- Modalidad de Estudios -->
              <div class="flex flex-col border-2 border-dashed border-surface-200
              dark:border-surface-700 rounded p-4 w-full space-y-2">
              <div class="font-semibold text-xl">{{formOperatingPlanFirstTemplate.section_2_5_title}}</div>
              <div class="p-4 border-2 rounded-2xl border-dotted border-surface-400 break-words">
                <div v-html="formOperatingPlanFirstTemplate.section_2_5_text"></div>
              </div>
            </div>
              <!-- Objetivos Academicos -->
              <div class="flex flex-col border-2 border-dashed border-surface-200
                dark:border-surface-700 rounded p-4 w-full space-y-2">
                <div class="font-semibold text-xl">{{formOperatingPlanFirstTemplate.section_2_6_title}}</div>
                <ObjetivosForm v-model="formOperatingPlanFirstTemplate.section_2_6_objetivos" />
              </div>
              <!-- Competencias -->
              <div class="flex flex-col border-2 border-dashed border-surface-200
                dark:border-surface-700 rounded p-4 w-full space-y-2">
                <div class="font-semibold text-xl">{{formOperatingPlanFirstTemplate.section_2_7_title}}</div>
                <ArrayCompetenciaForm
                  v-model="formOperatingPlanFirstTemplate.section_2_7_competencias!" />
                <Divider />
                <div class="flex flex-row justify-between items-center">
                  <div class="flex flex-col space-y-2">
                    <div class="font-semibold text-xl">
                      {{formOperatingPlanFirstTemplate.section_2_7_title}} - Asignaturas
                    </div>
                  </div>
                </div>
                <ArrayCompetenciaAsignaturaForm
                  v-model="formOperatingPlanFirstTemplate.section_2_7_asignaturas_competencias!" />
              </div>
              <!-- Perfil del Egresado/Graduado -->
              <div class="flex flex-col border-2 border-dashed border-surface-200
                dark:border-surface-700 rounded p-4 w-full space-y-2">
                <div class="font-semibold text-xl">{{formOperatingPlanFirstTemplate.section_2_8_title}}</div>
                <div class="p-4 border-2 rounded-2xl border-dotted border-surface-400 break-words">
                  <div v-html="formOperatingPlanFirstTemplate.section_2_8_text"></div>
                </div>
              </div>
              <!-- Estructura Curricular -->
              <div class="flex flex-col border-2 border-dashed border-surface-200
                dark:border-surface-700 rounded p-4 w-full space-y-2">
                <div class="font-semibold text-xl">{{formOperatingPlanFirstTemplate.section_2_9_title}}</div>
                <div class="p-4 border-2 rounded-2xl border-dotted border-surface-400 break-words">
                  <div v-html="formOperatingPlanFirstTemplate.section_2_9_text"></div>
                </div>
              </div>
              <!-- Duracion del Programa en Anios -->
              <div class="flex flex-col border-2 border-dashed border-surface-200
                dark:border-surface-700 rounded p-4 w-full space-y-2">
                <div class="font-semibold text-xl">{{formOperatingPlanFirstTemplate.section_2_10_title}}</div>
                <div class="p-4 border-2 rounded-2xl border-dotted border-surface-400 break-words">
                  <div v-html="formOperatingPlanFirstTemplate.section_2_10_text"></div>
                </div>
              </div>
              <!-- Documento de Actualizacion del Plan Curricular -->
              <div class="flex flex-col border-2 border-dashed border-surface-200
                dark:border-surface-700 rounded p-4 w-full space-y-2">
                <div class="font-semibold text-xl">{{formOperatingPlanFirstTemplate.section_2_11_title}}</div>
                <ArrayEstudioForm
                  v-model="formOperatingPlanFirstTemplate.section_2_11_actualizacion!" />
              </div>
              <!-- Plan de Estudios -->
              <div class="flex flex-col border-2 border-dashed border-surface-200
                dark:border-surface-700 rounded p-4 w-full space-y-2">
                <div class="font-semibold text-xl">{{formOperatingPlanFirstTemplate.section_2_12_title}}</div>
                <ProgramaGradoForm v-model="formOperatingPlanFirstTemplate.section_2_12_denominacion" />
                <Divider />
                <div class="flex flex-row justify-between items-center">
                  <div class="flex flex-col space-y-2">
                    <div class="font-semibold text-xl">
                      {{formOperatingPlanFirstTemplate.section_2_12_title}} - Detalles
                    </div>
                  </div>
                </div>
                <ArrayPlanEstudioForm
                  v-model="formOperatingPlanFirstTemplate.section_2_12_plan_estudios!" />
              </div>
              <!-- Estrategias de Ensenanza y Aprendizaje -->
              <div class="flex flex-col border-2 border-dashed border-surface-200
                dark:border-surface-700 rounded p-4 w-full space-y-2">
                <div class="font-semibold text-xl">{{formOperatingPlanFirstTemplate.section_2_13_title}}</div>
                <ArrayEstrategiaForm
                  v-model="formOperatingPlanFirstTemplate.section_2_13_estrategias!" />
              </div>
              <!-- Metodos de Ensenanza -->
              <div class="flex flex-col border-2 border-dashed border-surface-200
                dark:border-surface-700 rounded p-4 w-full space-y-2">
                <div class="font-semibold text-xl">{{formOperatingPlanFirstTemplate.section_2_14_title}}</div>
                <div class="p-4 border-2 rounded-2xl border-dotted border-surface-400 break-words">
                  <div v-html="formOperatingPlanFirstTemplate.section_2_14_text"></div>
                </div>
              </div>
              <!-- Metodologia de Evaluacion -->
              <div class="flex flex-col border-2 border-dashed border-surface-200
                dark:border-surface-700 rounded p-4 w-full space-y-2">
                <div class="font-semibold text-xl">{{formOperatingPlanFirstTemplate.section_2_15_title}}</div>
                <div class="p-4 border-2 rounded-2xl border-dotted border-surface-400 break-words">
                  <div v-html="formOperatingPlanFirstTemplate.section_2_15_text"></div>
                </div>
              </div>
              <!-- Malla Curricular Tabla y Sumilla -->
              <div class="flex flex-col border-2 border-dashed border-surface-200
                dark:border-surface-700 rounded p-4 w-full space-y-2">
                <div class="font-semibold text-xl">{{formOperatingPlanFirstTemplate.section_2_16_title}}</div>
                <div class="p-4 border-2 rounded-2xl border-dotted border-surface-400 break-words">
                  <div v-html="formOperatingPlanFirstTemplate.section_2_16_text"></div>
                </div>
              </div>
              <!-- Malla Curricular -->
              <div class="flex flex-col border-2 border-dashed border-surface-200
                dark:border-surface-700 rounded p-4 w-full space-y-2">
                <div class="font-semibold text-xl">{{formOperatingPlanFirstTemplate.section_2_16_1_title}}</div>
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
                    v-if="formOperatingPlanFirstTemplate.section_2_16_1_path !== ''" label="Descargar" class="w-24 h-12">
                  </Button>
                </div>
              </div>
              <!-- Sumillas -->
              <div class="flex flex-col border-2 border-dashed border-surface-200
                dark:border-surface-700 rounded p-4 w-full space-y-2">
                <div class="font-semibold text-xl">{{formOperatingPlanFirstTemplate.section_2_16_2_title}}</div>
                <ArraySumillaForm v-model="formOperatingPlanFirstTemplate.section_2_16_2_sumillas!" />
              </div>
              <!-- Denominacion del Programa de Maestria -->
              <div class="flex flex-col border-2 border-dashed border-surface-200
                dark:border-surface-700 rounded p-4 w-full space-y-2">
                <div class="font-semibold text-xl">{{formOperatingPlanFirstTemplate.section_3_title}}</div>
                <ArrayInput
                  v-model="formOperatingPlanFirstTemplate.section_3_linea_investigaciones!" />
                <Divider />
                <div class="flex flex-row justify-between items-center">
                  <div class="flex flex-col space-y-2">
                    <div class="font-semibold text-xl">Lineas de Investigacion con Docentes</div>
                  </div>
                </div>
                <ArrayLineaInvestigacionWithDocenteForm
                  v-model="formOperatingPlanFirstTemplate.section_3_linea_investigacion_with_docente!" />
              </div>
            </div>
            <div class="flex pt-6 justify-end">
              <Button label="Next" icon="pi pi-arrow-right" iconPos="right" @click="activateCallback('2')" />
            </div>
          </StepPanel>
          <StepPanel v-slot="{ activateCallback }" value="2">
            <div class="flex flex-col w-full gap-4">
              <!-- Perfil Postulante -->
              <div class="flex flex-col border-2 border-dashed border-surface-200
                dark:border-surface-700 rounded p-4 w-full">
                <div class="flex flex-row justify-between items-center">
                  <div class="flex flex-col space-y-2">
                    <div class="font-semibold text-xl">{{formOperatingPlanSecondTemplate.section_1_title}}</div>
                  </div>
                </div>
                <div class="p-4 border-2 rounded-2xl border-dotted border-surface-400 break-words">
                  <div v-html="formOperatingPlanSecondTemplate.section_1_text"></div>
                </div>
              </div>
              <!-- Informes e Inscripciones -->
              <div class="flex flex-col border-2 border-dashed border-surface-200
                dark:border-surface-700 rounded p-4 w-full">
                <div class="flex flex-row justify-between items-center">
                  <div class="flex flex-col space-y-2">
                    <div class="font-semibold text-xl">{{formOperatingPlanSecondTemplate.section_2_title}}</div>
                  </div>
                </div>
                <div class="p-4 border-2 rounded-2xl border-dotted border-surface-400 break-words">
                  <div v-html="formOperatingPlanSecondTemplate.section_2_text"></div>
                </div>
              </div>
              <!-- Evaluacion en el Proceso de Seleccion -->
              <div class="flex flex-col border-2 border-dashed border-surface-200
                dark:border-surface-700 rounded p-4 w-full">
                <div class="flex flex-row justify-between items-center">
                  <div class="flex flex-col space-y-2">
                    <div class="font-semibold text-xl">{{formOperatingPlanSecondTemplate.section_3_title}}</div>
                  </div>
                </div>
                <div class="p-4 border-2 rounded-2xl border-dotted border-surface-400 break-words">
                  <div v-html="formOperatingPlanSecondTemplate.section_3_text"></div>
                </div>
              </div>
              <!-- Justificacion y necesidad del Programa y Modalidad -->
              <div class="flex flex-col border-2 border-dashed border-surface-200
                dark:border-surface-700 rounded p-4 w-full">
                <div class="flex flex-row justify-between items-center">
                  <div class="flex flex-col space-y-2">
                    <div class="font-semibold text-xl">{{formOperatingPlanSecondTemplate.section_4_1_title}}</div>
                  </div>
                </div>
                <div class="p-4 border-2 rounded-2xl border-dotted border-surface-400 break-words">
                  <div v-html="formOperatingPlanSecondTemplate.section_4_1_text"></div>
                </div>
              </div>
              <!-- Plan de Financiamiento Economico -->
              <div class="flex flex-col border-2 border-dashed border-surface-200
                dark:border-surface-700 rounded p-4 w-full">
                <div class="flex flex-row justify-between items-center">
                  <div class="flex flex-col space-y-2">
                    <div class="font-semibold text-xl">{{formOperatingPlanSecondTemplate.section_4_2_title}}</div>
                  </div>
                </div>
                <div class="p-4 border-2 rounded-2xl border-dotted border-surface-400 break-words">
                  <div v-html="formOperatingPlanSecondTemplate.section_4_2_text"></div>
                </div>
              </div>
              <!-- Resumen Estudiantes por Semestre -->
              <div class="flex flex-col border-2 border-dashed border-surface-200
                dark:border-surface-700 rounded p-4 w-full">
                <div class="flex flex-row justify-between items-center">
                  <div class="flex flex-col space-y-2">
                    <div class="font-semibold text-xl">Resumen Estudiantes por Semestre</div>
                  </div>
                </div>
                <ArrayEstudianteSemestreForm
                  v-model="formOperatingPlanSecondTemplate.section_4_2_estudiantes_semestre!"
                />
              </div>
              <!-- Flujo de Ingresos -->
              <div class="flex flex-col border-2 border-dashed border-surface-200
                dark:border-surface-700 rounded p-4 w-full">
                <div class="flex flex-row justify-between items-center">
                  <div class="flex flex-col space-y-2">
                    <div class="font-semibold text-xl">Flujo de Ingresos</div>
                  </div>
                </div>
                <ArrayFlujoIngresoForm
                  v-model="formOperatingPlanSecondTemplate.section_4_2_flujo_ingresos!"
                />
              </div>
              <!-- Flujo de Egresos -->
              <div class="flex flex-col border-2 border-dashed border-surface-200
                dark:border-surface-700 rounded p-4 w-full">
                <div class="flex flex-row justify-between items-center">
                  <div class="flex flex-col space-y-2">
                    <div class="font-semibold text-xl">Flujo de Egresos</div>
                  </div>
                </div>
                <ArrayFlujoEgresoForm
                  v-model="formOperatingPlanSecondTemplate.section_4_2_flujo_egresos!"
                />
              </div>
              <!-- Distribucion de Ingresos -->
              <div class="flex flex-col border-2 border-dashed border-surface-200
                dark:border-surface-700 rounded p-4 w-full">
                <div class="flex flex-row justify-between items-center">
                  <div class="flex flex-col space-y-2">
                    <div class="font-semibold text-xl">Distribucion de Ingresos</div>
                  </div>
                </div>
                <ArrayDistribucionIngresoForm
                  v-model="formOperatingPlanSecondTemplate.section_4_2_distribucion_ingresos!"
                />
              </div>
              <!-- Necesidad de Aula -->
              <div class="flex flex-col border-2 border-dashed border-surface-200
                dark:border-surface-700 rounded p-4 w-full">
                <div class="flex flex-row justify-between items-center">
                  <div class="flex flex-col space-y-2">
                    <div class="font-semibold text-xl">Necesida de Aula</div>
                  </div>
                </div>
                <ArrayNecesidadAulaForm
                  v-model="formOperatingPlanSecondTemplate.section_5_necesidades_aula!"
                />
              </div>
              <!-- Ratio Estudiantes -->
              <div class="flex flex-col border-2 border-dashed border-surface-200
                dark:border-surface-700 rounded p-4 w-full">
                <div class="flex flex-row justify-between items-center">
                  <div class="flex flex-col space-y-2">
                    <div class="font-semibold text-xl">Ratio Estudiantes</div>
                  </div>
                </div>
                <ArrayRatioSemestreForm
                  v-model="formOperatingPlanSecondTemplate.section_5_ratio_estudiantes!"
                />
              </div>
              <!-- Ambientes a utilizar -->
              <div class="flex flex-col border-2 border-dashed border-surface-200
                dark:border-surface-700 rounded p-4 w-full">
                <div class="flex flex-row justify-between items-center">
                  <div class="flex flex-col space-y-2">
                    <div class="font-semibold text-xl">Ambientes a utilizar</div>
                  </div>
                </div>
                <ArrayAmbienteForm
                  v-model="formOperatingPlanSecondTemplate.section_5_ambientes!"
                />
              </div>
              <!-- Ambientes destinados por el uso del Programa -->
              <div class="flex flex-col border-2 border-dashed border-surface-200
                dark:border-surface-700 rounded p-4 w-full">
                <div class="flex flex-row justify-between items-center">
                  <div class="flex flex-col space-y-2">
                    <div class="font-semibold text-xl">Ambientes Destinados para el uso del Programa</div>
                  </div>
                </div>
                <ArrayAmbienteDestinadoForm
                  v-model="formOperatingPlanSecondTemplate.section_5_ambientes_destinados!"
                />
              </div>
              <!-- Listado de Docentes -->
              <div class="flex flex-col border-2 border-dashed border-surface-200
                dark:border-surface-700 rounded p-4 w-full">
                <div class="flex flex-row justify-between items-center">
                  <div class="flex flex-col space-y-2">
                    <div class="font-semibold text-xl">Listado de Docentes</div>
                  </div>
                </div>
                <ArrayPerfilDocenteForm
                  v-model="formOperatingPlanSecondTemplate.section_6_listado_docentes!"
                />
              </div>
              <!-- Requerimientos -->
              <div class="flex flex-col border-2 border-dashed border-surface-200
                dark:border-surface-700 rounded p-4 w-full">
                <div class="flex flex-row justify-between items-center">
                  <div class="flex flex-col space-y-2">
                    <div class="font-semibold text-xl">Requerimietnos</div>
                  </div>
                </div>
                <ArrayRequerimientoForm
                  v-model="formOperatingPlanSecondTemplate.section_6_requerimientos!"
                />
              </div>
            </div>
            <div class="flex pt-6 justify-between">
              <Button label="Back" severity="secondary" icon="pi pi-arrow-left"
                @click="activateCallback('1')" />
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
