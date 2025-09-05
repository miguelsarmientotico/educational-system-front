<script setup lang="ts">
import { useProcessUnitService } from '@/core/services/processUnit-service';
import { useOperatingPlanService } from '@/core/services/operatingPlan-service';
import { FilterMatchMode } from '@primevue/core/api';
import { useToast } from 'primevue/usetoast';
import { onMounted, ref } from 'vue';
import { useDateFormat } from '@vueuse/core';
import { useForm } from 'vee-validate';
import { toTypedSchema } from '@vee-validate/yup'
import * as yup from 'yup';
import * as _ from 'lodash';
import { useRouter, useRoute } from 'vue-router';
import { DatePicker, type FileUploadBeforeSendEvent, type FileUploadUploadEvent } from "primevue";
import { useSessionStore } from '@/core/store/session';
import type { OperatingPlan } from '@/core/models/OperatingPlan';
import type { Program } from '@/core/models/Program';
import { useProgramService } from '@/core/services/program-service';

const sessionStore = useSessionStore();
const token = sessionStore.token;

const operatingPlanService = useOperatingPlanService();
const processUnitService = useProcessUnitService();
const programService = useProgramService();

const router = useRouter();
const route = useRoute();

const toast = useToast();
const dt = ref();
const items = ref<OperatingPlan[]>();
const programOptions = ref<Program[]>();
const itemDialog = ref(false);
const deleteProductDialog = ref(false);
const deleteProductsDialog = ref(false);
const item = ref<Partial<OperatingPlan>>({});
const selectedProducts = ref([]);
const submitted = ref(false);
const filters = ref({
  global: { value: null, matchMode: FilterMatchMode.CONTAINS }
});
const apertureProcesUnitDialog = ref(false);

// Params url
const {processId} = route.params;

const processUnitId = ref<number | undefined>();

// Init
onMounted(async() => {
  const url = new URL(
    "http://localhost:8000/api/operating-plan-second-template"
  );

  const headers = {
    "Authorization": "Bearer {YOUR_AUTH_KEY}",
    "Content-Type": "application/json",
    "Accept": "application/json",
  };

  const body = {
    "section_1_text": "b",
    "section_2_text": "n",
    "section_3_text": "n",
    "section_4_1_text": "n",
    "section_4_2_text": "n",
    "section_4_2_estudiantes_semestre": [
      {
        "anio": "2020",
        "porcentaje": "10",
        "semestre": "1",
        "estudiantes": "2",
      }
    ],
    "section_4_2_flujo_ingresos": [
      {
        "concepto": "concepto 1",
        "cantidad": "10",
        "monto_personal": "100",
        "ingresos": [
          {
            "anio": "2020",
            "semestre": "1",
            "monto": "2000",
          }
        ],
      }
    ],
    "section_4_2_flujo_egresos": [
      {
        "concepto": "concepto 1",
        "cantidad": "10",
        "monto_personal": "100",
        "egresos": [
          {
            "anio": "2020",
            "semestre": "1",
            "monto": "2000",
          }
        ],
      }
    ],
    "section_4_2_flujo_caja": [
      {
        "anio": "2020",
        "semestre": "1",
        "ingreso": "2000",
        "egreso": "2000",
        "flujo_caja": "2000",
      }
    ],
    "section_4_2_distribucion_ingresos": [
      {
        "concepto": "concepto 1",
        "porcentaje": "10",
        "cantidad": "10",
        "ingresos": [
          {
            "anio": "2020",
            "semestre": "1",
            "monto": "2000",
          }
        ],
      }
    ],
    "section_5_necesidades_aula": [
      {
        "concepto": "concepto 1",
        "necesidades": [
          {
            "anio": "2020",
            "semestre": "1",
            "cantidad": "20",
          }
        ],
      }
    ],
    "section_5_ratio_estudiantes": [
      {
        "anio": "2020",
        "semestre": "1",
        "numero_estudiantes": "200",
        "numero_docentes": "20",
        "ratio": "20",
      }
    ],
    "section_5_ambientes": [
      {
        "codigo": "2020",
        "programa": "programa 1",
        "facultad": "facultad 1",
        "local": "201",
      }
    ],
    "section_5_ambientes_destinados": [
      {
        "ambiente": "ambiente 1",
        "facultad": "facultad a",
        "pabellon": "pabellon 1",
        "codigo": "2020",
        "aforo": "201",
      }
    ],
    "section_6_listado_docentes": [
      {
        "nombre": "ambiente ",
        "perfil": "facultad a",
        "tipo": "tiempo_completo",
      }
    ],
    "section_6_requerimientos": [
      {
        "concepto": "concepto a",
        "cantidad": "10",
      }
    ],
  };

  fetch(url, {
    method: "POST",
    headers,
    body: JSON.stringify(body),
  }).then(response => response.json());
  await loadInit();
});

const loadInit = async() => {
  try {
    const processUnit = await processUnitService.getMeByProcessId(processId as unknown as number);
    processUnitId.value = processUnit.id;
    await operatingPlanService.getOperatingPlansByProcessUnitId(processUnitId.value as unknown as number);
    items.value = operatingPlanService.operatingPlans;
    await programService.getProgramsMe();
    programOptions.value = programService.programs;
  } catch (error) {

  }
}

// Form OperatingPlan
const {
  setValues,
  handleSubmit,
  isSubmitting,
  defineField,
  resetForm,
  errors,
} = useForm<OperatingPlan>({
  initialValues: {
    program_id: undefined,
    details: '',
  },
  validationSchema: toTypedSchema(
    yup.object({
      id: yup.number().optional(),
      program_id: yup.number().optional(),
      details: yup.string().required(),
    })
  )
});
const [programId, programIdProps] = defineField('program_id', {
  validateOnModelUpdate: false,
});
const [details, detailsProps] = defineField('details', {
  validateOnModelUpdate: false,
});

// NewOrUpdate-view
function openNew() {
  item.value = {};
  submitted.value = false;
  itemDialog.value = true;
}
function editProduct(itemSelected: OperatingPlan) {
  setValues({
    id: itemSelected.id,
    program_id: itemSelected.program_id,
    details: itemSelected.details,
  });
  itemDialog.value = true;
}

// NewOrUpdate-function
const onSubmit = handleSubmit.withControlled(async values => {
  const {id, ...newValues} = values;
  if(!id) {
    await operatingPlanService.addOperatingPlan({
      ...newValues,
      process_unit_id: processUnitId.value,
    });
  }
  else {
    await operatingPlanService.updateOperatingPlan(id, {
      ...newValues,
      process_unit_id: processUnitId.value,
    });
  }
  resetForm();
  itemDialog.value = false;
})


// NewOrUpdateHide-view
function hideDialog() {
  resetForm();
  itemDialog.value = false;
  submitted.value = false;
}

// DeleteOne
function confirmDeleteProduct(itemSelected: OperatingPlan) {
  item.value = itemSelected;
  deleteProductDialog.value = true;
}
async function deleteProduct() {
  await operatingPlanService.deleteOperatingPlan(item.value.id!)
  deleteProductDialog.value = false;
  item.value = {};
  toast.add({ severity: 'success', summary: 'Successful', detail: 'Product Deleted', life: 3000 });
}

// DeleteMultiple
function confirmDeleteSelected() {
  deleteProductsDialog.value = true;
}
async function deleteSelectedProducts() {
  const ids: number[] = _.map(selectedProducts.value, 'id');
  await operatingPlanService.deleteMultipleOperatingPlan(ids);
  deleteProductsDialog.value = false;
  selectedProducts.value = [];
  toast.add({ severity: 'success', summary: 'Successful', detail: 'Products Deleted', life: 3000 });
}

// Export
function exportCSV() {
  dt.value.exportCSV();
}

// Aperture
async function apertureProcessUnit() {
  try {
    await processUnitService.addProcessUnitMe({
      process_id: processId as unknown as number,
    });
    apertureProcesUnitDialog.value = false;
    await loadInit();
    toast.add({ severity: 'success', summary: 'Successful', detail: 'Products Deleted', life: 3000 });
  } catch (error) {

  }
}


</script>
<template>
  <div>
    <div class="card">
      <!-- Buttons -->
      <Toolbar class="mb-6" v-if="processUnitId">
        <template #start>
          <Button label="New" icon="pi pi-plus" severity="secondary" class="mr-2" @click="openNew" />
          <Button label="Delete" icon="pi pi-trash" severity="secondary" @click="confirmDeleteSelected" :disabled="!selectedProducts || !selectedProducts.length" />
        </template>
        <template #end>
          <Button label="Export" icon="pi pi-upload" severity="secondary" @click="exportCSV" />
        </template>
      </Toolbar>
      <Toolbar class="mb-6" v-else>
        <template #end>
          <Button label="Aperturar Planes de Funcionamiento" icon="pi pi-upload"
            severity="secondary" @click="apertureProcesUnitDialog=true" />
        </template>
      </Toolbar>
      <!-- Table -->
      <DataTable
        ref="dt"
        v-model:selection="selectedProducts"
        :value="items"
        dataKey="id"
        :paginator="true"
        :rows="10"
        :filters="filters"
        paginatorTemplate="FirstPageLink PrevPageLink PageLinks NextPageLink LastPageLink CurrentPageReport RowsPerPageDropdown"
        :rowsPerPageOptions="[5, 10, 25]"
        currentPageReportTemplate="Showing {first} to {last} of {totalRecords} items"
      >
        <template #header>
          <div class="flex flex-wrap gap-2 items-center justify-between">
            <h4 class="m-0">Manage Products</h4>
            <!-- Search -->
            <IconField>
              <InputIcon>
                <i class="pi pi-search" />
              </InputIcon>
              <InputText v-model="filters['global'].value" placeholder="Search..." />
            </IconField>
          </div>
        </template>
        <Column selectionMode="multiple" style="width: 3rem" :exportable="false"></Column>
        <Column field="program_id" header="Programa" sortable style="min-width: 16rem">
          <template #body="slotProps">
            {{programOptions? programOptions.find((element) => element.id ===
            slotProps.data.program_id)!.name: slotProps.data.program_id? slotProps.data.program_id:
            'SIN ASIGNAR'}}
          </template>
        </Column>
        <Column field="details" header="Detalles" sortable style="min-width: 16rem"></Column>
        <Column field="state" header="Estado" sortable style="min-width: 16rem"></Column>
        <Column field="update_state" header="Estado Actualizacion" sortable style="min-width: 16rem"></Column>
        <Column :exportable="false" style="min-width: 12rem">
          <!-- TableOptions -->
          <template #body="slotProps">
            <Button icon="pi pi-pencil" outlined rounded class="mr-2" severity="success" @click="editProduct(slotProps.data)" />
            <Button icon="pi pi-trash" outlined rounded class="mr-2" severity="danger"
              @click="confirmDeleteProduct(slotProps.data)" />
            <Button icon="pi pi-chevron-right" outlined rounded severity="info"
              @click="()=>router.push({name: 'EscuelaDocOperatingPlanRedirect', params: { operatingPlanId: slotProps.data.id}})" />
          </template>
        </Column>
      </DataTable>
    </div>
    <!-- CreateOrUpdate -->
    <Dialog v-model:visible="itemDialog" :style="{ width: '450px' }" header="OperatingPlan Details" :modal="true">
      <div class="flex flex-col gap-6">
        <div>
          <label for="programId" class="block font-bold mb-3">Programa</label>
          <Select id="programId" v-model="programId" v-bind="programIdProps" editable
            :options="programOptions" optionLabel="name" optionValue="id" showClear
            placeholder="Select a GradeType" class="w-full md:w-56" autofocus
            :invalid="!!errors.program_id" fluid  />
          <small  class="text-red-500">{{errors.program_id}}</small>
        </div>
        <div>
          <label for="details" class="block font-bold mb-3">Detalles</label>
          <TextArea id="details" v-model="details" v-bind="detailsProps" rows="5" required="true" autofocus
            :invalid="!!errors.details" fluid />
          <small  class="text-red-500">{{errors.details}}</small>
        </div>
      </div>
      <template #footer>
        <Button label="Cancel" icon="pi pi-times" text @click="hideDialog" />
        <Button label="Save" :disabled="isSubmitting" icon="pi pi-check" @click="onSubmit()" />
      </template>
    </Dialog>
    <!-- DeleteOneDialog -->
    <Dialog v-model:visible="deleteProductDialog" :style="{ width: '450px' }" header="Confirm" :modal="true">
      <div class="flex items-center gap-4">
        <i class="pi pi-exclamation-triangle !text-3xl" />
        <span v-if="item"
        >Are you sure you want to delete <b>{{ item.name }}</b
          >?</span
        >
      </div>
      <template #footer>
        <Button label="No" icon="pi pi-times" text @click="deleteProductDialog = false" />
        <Button label="Yes" icon="pi pi-check" @click="deleteProduct" />
      </template>
    </Dialog>
    <!-- DeleteMultipleDialog -->
    <Dialog v-model:visible="deleteProductsDialog" :style="{ width: '450px' }" header="Confirm" :modal="true">
      <div class="flex items-center gap-4">
        <i class="pi pi-exclamation-triangle !text-3xl" />
        <span v-if="item">Are you sure you want to delete the selected items?</span>
      </div>
      <template #footer>
        <Button label="No" icon="pi pi-times" text @click="deleteProductsDialog = false" />
        <Button label="Yes" icon="pi pi-check" text @click="deleteSelectedProducts" />
      </template>
    </Dialog>
    <!-- Aperture -->
    <Dialog v-model:visible="apertureProcesUnitDialog" :style="{ width: '450px' }" header="Confirm" :modal="true">
      <div class="flex items-center gap-4">
        <i class="pi pi-exclamation-triangle !text-3xl" />
        <span v-if="item"
        >Are you sure you want
          >?</span
        >
      </div>
      <template #footer>
        <Button label="No" icon="pi pi-times" text @click="apertureProcesUnitDialog = false" />
        <Button label="Yes" icon="pi pi-check" @click="apertureProcessUnit" />
      </template>
    </Dialog>
  </div>
</template>
