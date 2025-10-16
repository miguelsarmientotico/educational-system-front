<script setup lang="ts">
import { useOperatingPlanCourseService } from '@/core/services/operatingPlanCourse-service';
import { FilterMatchMode } from '@primevue/core/api';
import { useToast } from 'primevue/usetoast';
import { onMounted, ref } from 'vue';
import { useForm } from 'vee-validate';
import { toTypedSchema } from '@vee-validate/yup'
import * as yup from 'yup';
import * as _ from 'lodash';
import { useRoute } from 'vue-router';
import type { FileUploadBeforeSendEvent, FileUploadUploadEvent } from "primevue";
import { useSessionStore } from '@/core/store/session';
import type { OperatingPlanCourse } from '@/core/models/OperatingPlanCourse';

const sessionStore = useSessionStore();
const token = sessionStore.token;
const operatingPlanCourseService = useOperatingPlanCourseService();
const route = useRoute();
const toast = useToast();
const dt = ref();
const items = ref<OperatingPlanCourse[]>();
const itemDialog = ref(false);
const importProductDialog = ref(false);
const deleteProductDialog = ref(false);
const deleteProductsDialog = ref(false);
const item = ref<Partial<OperatingPlanCourse>>({});
const selectedProducts = ref([]);
const submitted = ref(false);
const filters = ref({
  global: { value: null, matchMode: FilterMatchMode.CONTAINS }
});

const {operatingPlanId} = route.params;

// Init
onMounted(async() => {
  await operatingPlanCourseService.getOperatingPlanCoursesByOperatingPlanId(operatingPlanId as unknown as number);
  items.value = operatingPlanCourseService.operatingPlanCourses;
});

// Form OperatingPlanCourse
const {
  setValues,
  handleSubmit,
  isSubmitting,
  defineField,
  resetForm,
  errors,
} = useForm<OperatingPlanCourse>({
  initialValues: {
    in_person_hours: 0,
    remote_hours: 0,
  },
  validationSchema: toTypedSchema(
    yup.object({
      id: yup.number().optional(),
      in_person_hours: yup.number().min(1).required(),
      remote_hours: yup.number().min(1).required(),
    }),
  )
});

const [in_person_hours, in_person_hoursProps] = defineField('in_person_hours', {
  validateOnModelUpdate: false,
});
const [remote_hours, remote_hoursProps] = defineField('remote_hours', {
  validateOnModelUpdate: false,
});

const updateDefault = () => {
  operatingPlanCourseService.updateDefaultOperatingPlanCoursesByOperatingPlanId(
    operatingPlanId as unknown as number
  );
}

// NewOrUpdate-view
function openNew() {
  item.value = {};
  submitted.value = false;
  itemDialog.value = true;
}
function editProduct(itemSelected: OperatingPlanCourse) {
  setValues({
    id: itemSelected.id,
    in_person_hours: itemSelected.in_person_hours,
    remote_hours: itemSelected.remote_hours,
  });
  itemDialog.value = true;
}

// NewOrUpdate-function
const onSubmit = handleSubmit.withControlled(async values => {
  const {id, ...newValues} = values;
  if(id) {
    await operatingPlanCourseService.updateOperatingPlanCourse(id, {
      ...newValues,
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

// FileUpload
function beforeSend(event: FileUploadBeforeSendEvent) {
  event.xhr.setRequestHeader('Authorization', `Bearer ${token}`);
  event.xhr.setRequestHeader('X-Requested-With', 'XMLHttpRequest');
}

const upload = async(event: FileUploadUploadEvent) => {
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
function confirmDeleteProduct(itemSelected: OperatingPlanCourse) {
  item.value = itemSelected;
  deleteProductDialog.value = true;
}
async function deleteProduct() {
  await operatingPlanCourseService.deleteOperatingPlanCourse(item.value.id!)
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
  await operatingPlanCourseService.deleteMultipleOperatingPlanCourse(ids);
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
          <Button label="Actualizar" icon="pi pi-sync" severity="secondary" class="mr-2"
            @click="updateDefault" />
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
        currentPageReportTemplate="Mostrando del {first} al {last} de {totalRecords} cursos"
      >
        <template #header>
          <div class="flex flex-wrap gap-2 items-center justify-between">
            <h4 class="m-0">Cursos</h4>
            <!-- Search -->
            <IconField>
              <InputIcon>
                <i class="pi pi-search" />
              </InputIcon>
              <InputText v-model="filters['global'].value" placeholder="Buscar..." />
            </IconField>
          </div>
        </template>
        <Column field="code" header="Codigo" sortable
          style="width: 6.5rem; min-width: 6.5rem; max-width: 6.5rem;"
        >
          <template #body="slotProps">
            {{slotProps.data.course.code}}
          </template>
        </Column>
        <Column header="Nombre" sortable
          style="min-width: 12rem"
        >
          <template #body="slotProps">
            {{slotProps.data.course.name}}
          </template>
        </Column>
        <Column header="Sem." sortable
          style="width: 5rem; min-width: 5rem; max-width: 5rem;"
        >
          <template #body="slotProps">
            {{slotProps.data.course.semester}}
          </template>
        </Column>
        <Column header="Crd." sortable
          style="width: 5rem; min-width: 5rem; max-width: 5rem;"
        >
          <template #body="slotProps">
            {{slotProps.data.course.credits}}
          </template>
        </Column>
        <Column header="Hrs." sortable
          style="width: 5rem; min-width: 5rem; max-width: 5rem;"
        >
          <template #body="slotProps">
            {{slotProps.data.course.total_hours}}
          </template>
        </Column>
        <Column field="in_person_hours" header="Pres." sortable
          style="width: 5rem; min-width: 5rem; max-width: 5rem;"
        ></Column>
        <Column field="remote_hours" header="Virt." sortable
          style="width: 5rem; min-width: 5rem; max-width: 5rem;"
        ></Column>
        <Column :exportable="false" style="width: 8rem; min-width: 8rem; max-width: 8rem;">
          <template #body="slotProps">
            <Button icon="pi pi-pencil" outlined rounded class="mr-2" @click="editProduct(slotProps.data)" />
            <Button icon="pi pi-trash" outlined rounded class="mr-2" severity="danger"
              @click="confirmDeleteProduct(slotProps.data)" />
          </template>
        </Column>
      </DataTable>
    </div>
    <!-- CreateOrUpdate -->
    <Dialog v-model:visible="itemDialog" :style="{ width: '450px' }" header="OperatingPlanCourse Details" :modal="true">
      <div class="flex flex-col gap-6">
        <div>
          <label for="inPersonHours" class="block font-bold mb-3">Horas Presenciales</label>
          <InputNumber id="inPersonHours" v-model="in_person_hours" v-bind="in_person_hoursProps" required
            inputId="minmax-buttons" mode="decimal" showButtons :min="1" :max="100" autofocus
            :invalid="!!errors.in_person_hours" fluid />
          <small  class="text-red-500">{{errors.in_person_hours}}</small>
        </div>
        <div>
          <label for="remoteHours" class="block font-bold mb-3">Horas Remotas</label>
          <InputNumber id="remoteHours" v-model="remote_hours" v-bind="remote_hoursProps" required
            inputId="minmax-buttons" mode="decimal" showButtons :min="1" :max="100" autofocus
            :invalid="!!errors.remote_hours" fluid />
          <small  class="text-red-500">{{errors.remote_hours}}</small>
        </div>
      </div>
      <template #footer>
        <Button label="Cancelar" icon="pi pi-times" text @click="hideDialog" />
        <Button label="Guardar" :disabled="isSubmitting" icon="pi pi-check" @click="onSubmit()" />
      </template>
    </Dialog>
    <!-- ImportDialog -->
    <Dialog v-model:visible="importProductDialog" :style="{ width: '450px' }"
      header="OperatingPlanCourse Details" :modal="true">
      <div class="flex flex-col gap-6">
        <div>
          <label for="name" class="block font-bold mb-3">Documento Excel (XSLX)</label>
          <FileUpload ref="imporFileUploadRef" name="file"
            :url="`http://localhost:8000/api/operatingPlanCourse/${operatingPlanId}/import`"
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
