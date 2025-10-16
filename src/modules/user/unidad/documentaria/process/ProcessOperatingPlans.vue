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
      details: yup.string().optional(),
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
          <Button label="Nuevo" icon="pi pi-plus" severity="secondary" class="mr-2" @click="openNew" />
          <Button label="Eliminar" icon="pi pi-trash" severity="secondary" @click="confirmDeleteSelected" :disabled="!selectedProducts || !selectedProducts.length" />
        </template>
        <template #end>
          <Button label="Exportar" icon="pi pi-upload" severity="secondary" @click="exportCSV" />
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
            <h4 class="m-0">Planes de Funcionamiento</h4>
            <!-- Search -->
            <IconField>
              <InputIcon>
                <i class="pi pi-search" />
              </InputIcon>
              <InputText v-model="filters['global'].value" placeholder="Buscar..." />
            </IconField>
          </div>
        </template>
        <Column selectionMode="multiple" style="width: 3rem" :exportable="false"></Column>
        <Column field="update_state"
          style="width: 3.5rem; min-width: 3.5rem; max-width: 3.5rem;"
        >
          <template #body="slotProps">
            <div class="flex items-center justify-center w-6 h-6">
              <svg width="12" height="12" class="inline-block">
                <circle cx="6" cy="6" r="5" fill="#34D399" />
              </svg>
            </div>
          </template>
        </Column>
        <Column header="Programa" sortable
          style="min-width: 16rem"
        >
          <template #body="slotProps">
            <div v-if="slotProps.data.program">
              Codigo: {{slotProps.data.program?.code}} / Anio: {{slotProps.data.program?.plan_year}}
              <br/>
              {{slotProps.data.program.name}}
            </div>
            <div v-else>
              {{slotProps.data.details}}
            </div>
          </template>
        </Column>
        <Column field="state" header="Estado" sortable
          style="width: 7.5rem; min-width: 7.5rem; max-width: 7.5rem;"
        >
        </Column>
        <Column :exportable="false" style="width: 10.5rem; min-width: 10.5rem; max-width: 10.5rem;">
          <!-- TableOptions -->
          <template #body="slotProps">
            <Button icon="pi pi-pencil" outlined rounded class="mr-2" severity="success" @click="editProduct(slotProps.data)" />
            <Button icon="pi pi-trash" outlined rounded class="mr-2" severity="danger"
              @click="confirmDeleteProduct(slotProps.data)" />
            <Button icon="pi pi-chevron-right" outlined rounded severity="info"
              @click="()=>router.push({name: 'UnidadDocOperatingPlanRedirect', params: { operatingPlanId: slotProps.data.id}})" />
          </template>
        </Column>
      </DataTable>
    </div>
    <!-- CreateOrUpdate -->
    <Dialog v-model:visible="itemDialog" :style="{ width: '450px' }" header="Plan de Funcionamiento" :modal="true">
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
        <Button label="Cancelar" icon="pi pi-times" text @click="hideDialog" />
        <Button label="Guardar" :disabled="isSubmitting" icon="pi pi-check" @click="onSubmit()" />
      </template>
    </Dialog>
    <!-- DeleteOneDialog -->
    <Dialog v-model:visible="deleteProductDialog" :style="{ width: '450px' }" header="Confirmar" :modal="true">
      <div class="flex items-center gap-4">
        <i class="pi pi-exclamation-triangle !text-3xl" />
        <span v-if="item"
        >¿Estás seguro de que deseas eliminar <b>{{ item.program ? item.program.name : item.details }}</b
          >?</span
        >
      </div>
      <template #footer>
        <Button label="No" icon="pi pi-times" text @click="deleteProductDialog = false" />
        <Button label="Yes" icon="pi pi-check" @click="deleteProduct" />
      </template>
    </Dialog>
    <!-- DeleteMultipleDialog -->
    <Dialog v-model:visible="deleteProductsDialog" :style="{ width: '450px' }" header="Confirmar" :modal="true">
      <div class="flex items-center gap-4">
        <i class="pi pi-exclamation-triangle !text-3xl" />
        <span v-if="item">¿Está seguro de que desea eliminar los planes de funcionamiento seleccionados?</span>
      </div>
      <template #footer>
        <Button label="No" icon="pi pi-times" text @click="deleteProductsDialog = false" />
        <Button label="Si" icon="pi pi-check" text @click="deleteSelectedProducts" />
      </template>
    </Dialog>
    <!-- Aperture -->
    <Dialog v-model:visible="apertureProcesUnitDialog" :style="{ width: '450px' }" header="Confirmar" :modal="true">
      <div class="flex items-center gap-4">
        <i class="pi pi-exclamation-triangle !text-3xl" />
        <span v-if="item"
        >¿Desea aperturar su participacion en el Proceso
          ?</span
        >
      </div>
      <template #footer>
        <Button label="No" icon="pi pi-times" text @click="apertureProcesUnitDialog = false" />
        <Button label="Si" icon="pi pi-check" @click="apertureProcessUnit" />
      </template>
    </Dialog>
  </div>
</template>
