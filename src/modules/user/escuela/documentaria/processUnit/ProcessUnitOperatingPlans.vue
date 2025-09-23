<script setup lang="ts">
import { useOperatingPlanService } from '@/core/services/operatingPlan-service';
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
import type { OperatingPlan } from '@/core/models/OperatingPlan';

const sessionStore = useSessionStore();
const token = sessionStore.token;
const operatingPlanService = useOperatingPlanService();
const router = useRouter();
const route = useRoute();
const toast = useToast();
const dt = ref();
const items = ref<OperatingPlan[]>();
const itemDialog = ref(false);
const importProductDialog = ref(false);
const deleteProductDialog = ref(false);
const deleteProductsDialog = ref(false);
const item = ref<Partial<OperatingPlan>>({});
const selectedProducts = ref([]);
const submitted = ref(false);
const filters = ref({
  global: { value: null, matchMode: FilterMatchMode.CONTAINS }
});

const { processUnitId } = route.params;

// Init
onMounted(async() => {
  await operatingPlanService.getOperatingPlansByProcessUnitId(processUnitId as unknown as number);
  items.value = operatingPlanService.operatingPlans;
});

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
function editProduct(itemSelected: OperatingPlan) {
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
    await operatingPlanService.addOperatingPlan(newValues);
  }
  else {
    await operatingPlanService.updateOperatingPlan(id, newValues);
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
        <Column field="program" header="Programa" sortable
          style="width: 12rem; min-width: 12rem; max-width: 24rem;"
        >
          <template #body="slotProps">
            {{!!slotProps.data.program?slotProps.data.program.name:'Programa no creado'}}
          </template>
        </Column>
        <Column field="details" header="Detalles" sortable
          style="min-width: 12rem;"
        >
        </Column>
        <Column header="Anio" sortable
          style="width: 5rem; min-width: 5rem; max-width: 5rem;"
        >
          <template #body="slotProps">
            {{!!slotProps.data.program?slotProps.data.program.plan_year:''}}
          </template>
        </Column>
        <Column header="Tipo" sortable
          style="width: 7.5rem; min-width: 7.5rem; max-width: 7.5rem;"
        >
          <template #body="slotProps">
            {{!!slotProps.data.program?slotProps.data.program.type:''}}
          </template>
        </Column>
        <Column field="state" header="Estado" sortable
          style="width: 8rem; min-width: 8rem; max-width: 8rem;"
        >
        </Column>
        <Column :exportable="false" style="width: 4.5rem; min-width: 4.5rem; max-width: 4.5rem;"
        >
          <!-- TableOptions -->
          <template #body="slotProps">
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
    <Dialog v-model:visible="importProductDialog" :style="{ width: '450px' }" header="OperatingPlan Details" :modal="true">
      <div class="flex flex-col gap-6">
        <div>
          <label for="name" class="block font-bold mb-3">Documento Excel (XSLX)</label>
          <FileUpload ref="imporFileUploadRef" name="file"
            url="http://localhost:8000/api/operatingPlan/import"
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
