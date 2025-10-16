<script setup lang="ts">
import { useProcessUnitService } from '@/core/services/processUnit-service';
import { FilterMatchMode } from '@primevue/core/api';
import { useToast } from 'primevue/usetoast';
import { onMounted, ref } from 'vue';
import { useDateFormat } from '@vueuse/core';
import { useForm } from 'vee-validate';
import { toTypedSchema } from '@vee-validate/yup'
import * as yup from 'yup';
import * as _ from 'lodash';
import { useRoute, useRouter } from 'vue-router';
import type { FileUploadBeforeSendEvent, FileUploadUploadEvent } from "primevue";
import { useSessionStore } from '@/core/store/session';
import type { ProcessUnit } from '@/core/models/ProcessUnit';

const sessionStore = useSessionStore();
const token = sessionStore.token;
const processUnitService = useProcessUnitService();
const router = useRouter();
const route = useRoute();
const toast = useToast();
const dt = ref();
const items = ref<ProcessUnit[]>();
const itemDialog = ref(false);
const importProductDialog = ref(false);
const deleteProductDialog = ref(false);
const deleteProductsDialog = ref(false);
const item = ref<Partial<ProcessUnit>>({});
const selectedProducts = ref([]);
const submitted = ref(false);
const filters = ref({
  global: { value: null, matchMode: FilterMatchMode.CONTAINS }
});

const { processId } = route.params;

// Init
onMounted(async() => {
  await processUnitService.getProcessUnitsByProcessId(processId as unknown as number);
  items.value = processUnitService.processUnits;
});

// Form ProcessUnit
const {
  setValues,
  handleSubmit,
  isSubmitting,
  defineField,
  resetForm,
  errors,
} = useForm<ProcessUnit>({
  initialValues: {
    name: '',
  },
  validationSchema: toTypedSchema(
    yup.object({
      id: yup.number().optional(),
      name: yup.string().required('El Campo es requerido'),
    }),
  )
});
const [name, nameProps] = defineField('name', {
  validateOnModelUpdate: false,
});

// NewOrUpdate-view
function openNew() {
  item.value = {};
  submitted.value = false;
  itemDialog.value = true;
}
function editProduct(itemSelected: ProcessUnit) {
  setValues({
    id: itemSelected.id,
    name: itemSelected.name,
  });
  itemDialog.value = true;
}

// NewOrUpdate-function
const onSubmit = handleSubmit.withControlled(async values => {
  const {id, ...newValues} = values;
  if(!id) {
    await processUnitService.addProcessUnit(newValues);
  }
  else {
    await processUnitService.updateProcessUnit(id, newValues);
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

// FileUpload
function beforeSend(event: FileUploadBeforeSendEvent) {
  event.xhr.setRequestHeader('Authorization', `Bearer ${token}`);
  event.xhr.setRequestHeader('X-Requested-With', 'XMLHttpRequest');
}

const upload = (event: FileUploadUploadEvent) => {
  console.log('event', event);
  toast.add({ severity: 'info', summary: 'Success', detail: 'File Uploaded', life: 3000 });
};

const importFileUploadRef = ref();
async function importProduct() {
  importProductDialog.value = true;
}

async function hideImportProduct() {
  if (importFileUploadRef.value) {
    importFileUploadRef.value.clear(); // Método interno de PrimeVue
  }
  importProductDialog.value = false;
}

// DeleteOne
function confirmDeleteProduct(itemSelected: ProcessUnit) {
  item.value = itemSelected;
  deleteProductDialog.value = true;
}
async function deleteProduct() {
  await processUnitService.deleteProcessUnit(item.value.id!)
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
  await processUnitService.deleteMultipleProcessUnit(ids);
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
      <!--
      <Toolbar class="mb-6">
        <template #start>
          <Button label="New" icon="pi pi-plus" severity="secondary" class="mr-2" @click="openNew" />
          <Button label="Import" icon="pi pi-download" severity="secondary" @click="importProduct()" />
          <Button label="Delete" icon="pi pi-trash" severity="secondary" @click="confirmDeleteSelected" :disabled="!selectedProducts || !selectedProducts.length" />
        </template>
        <template #end>
          <Button label="Export" icon="pi pi-upload" severity="secondary" @click="exportCSV" />
        </template>
      </Toolbar>
      -->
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
        currentPageReportTemplate="Mostrando del {first} al {last} de {totalRecords} unidades"
      >
        <template #header>
          <div class="flex flex-wrap gap-2 items-center justify-between">
            <h4 class="m-0">Unidades</h4>
            <!-- Search -->
            <IconField>
              <InputIcon>
                <i class="pi pi-search" />
              </InputIcon>
              <InputText v-model="filters['global'].value" placeholder="Buscar..." />
            </IconField>
          </div>
        </template>
        <Column field="unit" header="Unidad" sortable style="min-width: 16rem">
          <template #body="slotProps">
            {{slotProps.data.unit.name}}
          </template>
        </Column>
        <Column field="updated_at" header="Ultima Actualizacion" sortable
          style="width: 14rem; min-width: 14rem; max-width: 14rem;"
        >
          <template #body="slotProps">
            {{useDateFormat(slotProps.data.updatedAt, 'YYYY-MM-DD HH:mm:ss')}}
          </template>
        </Column>
        <Column :exportable="false"
          style="width: 4.5rem; min-width: 4.5rem; max-width: 4.5rem;"
        >
          <!-- TableOptions -->
          <template #body="slotProps">
            <!--
            <Button icon="pi pi-pencil" outlined rounded class="mr-2" severity="success" @click="editProduct(slotProps.data)" />
            <Button icon="pi pi-trash" outlined rounded class="mr-2" severity="danger"
              @click="confirmDeleteProduct(slotProps.data)" />
            -->
            <Button icon="pi pi-chevron-right" outlined rounded severity="info"
              @click="()=>router.push({name: 'EscuelaDocProcessUnitRedirect', params: { processUnitId: slotProps.data.id}})" />
          </template>
        </Column>
      </DataTable>
    </div>
    <!-- CreateOrUpdate -->
    <Dialog v-model:visible="itemDialog" :style="{ width: '450px' }" header="ProcessUnit Details" :modal="true">
      <div class="flex flex-col gap-6">
        <div>
          <label for="name" class="block font-bold mb-3">Name</label>
          <InputText id="name" v-model="name" v-bind="nameProps" required="true" autofocus
            :invalid="!!errors.name" fluid />
          <small  class="text-red-500">{{errors.name}}</small>
        </div>
      </div>
      <template #footer>
        <Button label="Cancel" icon="pi pi-times" text @click="hideDialog" />
        <Button label="Save" :disabled="isSubmitting" icon="pi pi-check" @click="onSubmit()" />
      </template>
    </Dialog>
    <!-- ImportDialog -->
    <Dialog v-model:visible="importProductDialog" :style="{ width: '450px' }" header="ProcessUnit Details" :modal="true">
      <div class="flex flex-col gap-6">
        <div>
          <label for="name" class="block font-bold mb-3">Documento Excel (XSLX)</label>
          <FileUpload ref="imporFileUploadRef" name="file"
            url="http://localhost:8000/api/processUnit/import"
            @before-send="beforeSend" @upload="upload"
            :multiple="false" accept=".xlsx, application/vnd.openxmlformats-officedocument.spreadsheetml.sheet" :maxFileSize="1000000">
            <template #empty>
              <span>Drag and drop files to here to upload.</span>
            </template>
          </FileUpload>
        </div>
      </div>
      <template #footer>
        <Button label="Cancel" icon="pi pi-times" text @click="hideImportProduct" />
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
  </div>
</template>
