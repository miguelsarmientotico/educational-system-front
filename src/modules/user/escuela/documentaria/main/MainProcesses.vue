<script setup lang="ts">
import { useProcessService } from '@/core/services/process-service';
import { FilterMatchMode } from '@primevue/core/api';
import { useToast } from 'primevue/usetoast';
import { onMounted, ref } from 'vue';
import { useDateFormat } from '@vueuse/core';
import { useForm } from 'vee-validate';
import { toTypedSchema } from '@vee-validate/yup'
import * as yup from 'yup';
import * as _ from 'lodash';
import { useRouter } from 'vue-router';
import { DatePicker, type FileUploadBeforeSendEvent, type FileUploadUploadEvent } from "primevue";
import { useSessionStore } from '@/core/store/session';
import type { Process } from '@/core/models/Process';

const sessionStore = useSessionStore();
const token = sessionStore.token;
const processService = useProcessService();
const router = useRouter();
const toast = useToast();
const dt = ref();
const items = ref<Process[]>();
const itemDialog = ref(false);
const deleteProductDialog = ref(false);
const deleteProductsDialog = ref(false);
const item = ref<Partial<Process>>({});
const selectedProducts = ref([]);
const submitted = ref(false);
const filters = ref({
  global: { value: null, matchMode: FilterMatchMode.CONTAINS }
});

// Init
onMounted(async() => {
  await processService.getProcesses();
  items.value = processService.processes;
});

// Form Process
const {
  setValues,
  handleSubmit,
  isSubmitting,
  defineField,
  resetForm,
  errors,
} = useForm<Process>({
  initialValues: {
    phase: '',
    year: '2025',
    opening_date: new Date(2025, 11, 12),
    closing_date: new Date(2025, 11, 12),
    details: '',
  },
  validationSchema: toTypedSchema(
    yup.object({
      id: yup.number().optional(),
      phase: yup.string().required(),
      year: yup.string().length(4).required(),
      opening_date: yup.date().required(),
      closing_date: yup.date().required(),
      details: yup.string().optional(),
    }),
  )
});
const [phase, phaseProps] = defineField('phase', {
  validateOnModelUpdate: false,
});
const [year, yearProps] = defineField('year', {
  validateOnModelUpdate: false,
});
const [openingDate, openingDateProps] = defineField('opening_date', {
  validateOnModelUpdate: false,
});
const [closingDate, closingDateProps] = defineField('closing_date', {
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
function editProduct(itemSelected: Process) {
  setValues({
    id: itemSelected.id,
    phase: itemSelected.phase,
    year: itemSelected.year,
    opening_date: itemSelected.opening_date,
    closing_date: itemSelected.closing_date,
    details: itemSelected.details,
  });
  itemDialog.value = true;
}

// NewOrUpdate-function
const onSubmit = handleSubmit.withControlled(async values => {
  const {id, ...newValues} = values;
  if(!id) {
    await processService.addProcess(newValues);
  }
  else {
    await processService.updateProcess(id, newValues);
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
function confirmDeleteProduct(itemSelected: Process) {
  item.value = itemSelected;
  deleteProductDialog.value = true;
}
async function deleteProduct() {
  await processService.deleteProcess(item.value.id!)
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
  await processService.deleteMultipleProcess(ids);
  deleteProductsDialog.value = false;
  selectedProducts.value = [];
  toast.add({ severity: 'success', summary: 'Successful', detail: 'Products Deleted', life: 3000 });
}

// Export
function exportCSV() {
  dt.value.exportCSV();
}

</script>
<template>
  <div>
    <div class="card">
      <!-- Buttons -->
      <Toolbar class="mb-6">
        <template #start>
          <Button label="Nuevo" icon="pi pi-plus" severity="secondary" class="mr-2" @click="openNew" />
          <Button label="Eliminar" icon="pi pi-trash" severity="secondary" @click="confirmDeleteSelected" :disabled="!selectedProducts || !selectedProducts.length" />
        </template>
        <template #end>
          <Button label="Exportar" icon="pi pi-upload" severity="secondary" @click="exportCSV" />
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
        currentPageReportTemplate="Mostrando del {first} al {last} de {totalRecords} procesos"
      >
        <template #header>
          <div class="flex flex-wrap gap-2 items-center justify-between">
            <h4 class="m-0">Procesos</h4>
            <!-- Search -->
            <IconField>
              <InputIcon>
                <i class="pi pi-search" />
              </InputIcon>
              <InputText v-model="filters['global'].value" placeholder="Buscar..." />
            </IconField>
          </div>
        </template>
        <Column selectionMode="multiple" :exportable="false"
          style="width: 3.5rem; min-width: 3.5rem; max-width: 3.5rem;"
        ></Column>
        <Column field="phase" header="Fase" sortable
          style="min-width: 8rem;"
        ></Column>
        <Column field="year" header="Anio" sortable
          style="width: 5.5rem; min-width: 5.5rem; max-width: 5.5rem;"
        ></Column>
        <Column field="opening_date" header="Apertura" sortable
          style="width: 7.5rem; min-width: 7.5rem; max-width: 7.5rem;"
        >
          <template #body="slotProps">
            {{useDateFormat(slotProps.data.opening_date, 'DD-MM-YYYY')}}
          </template>
        </Column>
        <Column field="closing_date" header="Cierre" sortable
          style="width: 7.5rem; min-width: 7.5rem; max-width: 7.5rem;"
        >
          <template #body="slotProps">
            {{useDateFormat(slotProps.data.closing_date, 'DD-MM-YYYY')}}
          </template>
        </Column>
        <Column :exportable="false"
          style="width: 10.5rem; min-width: 10.5rem; max-width: 10.5rem;"
        >
          <!-- TableOptions -->
          <template #body="slotProps">
            <Button icon="pi pi-pencil" outlined rounded class="mr-2" severity="success" @click="editProduct(slotProps.data)" />
            <Button icon="pi pi-trash" outlined rounded class="mr-2" severity="danger"
              @click="confirmDeleteProduct(slotProps.data)" />
            <Button icon="pi pi-chevron-right" outlined rounded severity="info"
              @click="()=>router.push({name: 'EscuelaDocProcessRedirect', params: { processId: slotProps.data.id}})" />
          </template>
        </Column>
      </DataTable>
    </div>
    <!-- CreateOrUpdate -->
    <Dialog v-model:visible="itemDialog" :style="{ width: '450px' }" header="Proceso" :modal="true">
      <div class="flex flex-col gap-6">
        <div>
          <label for="phase" class="block font-bold mb-3">Fase</label>
          <InputText id="phase" v-model="phase" v-bind="phaseProps" required="true" autofocus
            :invalid="!!errors.phase" fluid />
          <small  class="text-red-500">{{errors.phase}}</small>
        </div>
        <div>
          <label for="year" class="block font-bold mb-3">Anio</label>
          <InputText id="year" v-model="year" v-bind="yearProps" required="true" autofocus
            :invalid="!!errors.year" fluid />
          <small  class="text-red-500">{{errors.year}}</small>
        </div>
        <div>
          <label for="opening_date" class="block font-bold mb-3">Fecha Apertura</label>
          <DatePicker id="opening_date" v-model="openingDate" v-bind="openingDateProps"
            date-format="dd/mm/yy" showIcon icon-display="input" required="true" autofocus
            :invalid="!!errors.opening_date" fluid />
          <small  class="text-red-500">{{errors.opening_date}}</small>
        </div>
        <div>
          <label for="closing_date" class="block font-bold mb-3">Fecha Cierre</label>
          <DatePicker id="closing_date" v-model="closingDate" v-bind="closingDateProps"
            date-format="dd/mm/yy" showIcon icon-display="input" required="true" autofocus
            :invalid="!!errors.closing_date" fluid />
          <small  class="text-red-500">{{errors.closing_date}}</small>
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
    <Dialog v-model:visible="deleteProductDialog" :style="{ width: '450px' }" header="Confirm" :modal="true">
      <div class="flex items-center gap-4">
        <i class="pi pi-exclamation-triangle !text-3xl" />
        <span v-if="item"
        >¿Estás seguro de que deseas eliminar <b>{{ item.phase }}</b
          >?</span
        >
      </div>
      <template #footer>
        <Button label="No" icon="pi pi-times" text @click="deleteProductDialog = false" />
        <Button label="Si" icon="pi pi-check" @click="deleteProduct" />
      </template>
    </Dialog>
    <!-- DeleteMultipleDialog -->
    <Dialog v-model:visible="deleteProductsDialog" :style="{ width: '450px' }" header="Confirmar" :modal="true">
      <div class="flex items-center gap-4">
        <i class="pi pi-exclamation-triangle !text-3xl" />
        <span v-if="item">¿Está seguro de que desea eliminar los procesos seleccionados?</span>
      </div>
      <template #footer>
        <Button label="No" icon="pi pi-times" text @click="deleteProductsDialog = false" />
        <Button label="Si" icon="pi pi-check" text @click="deleteSelectedProducts" />
      </template>
    </Dialog>
  </div>
</template>
