<script setup lang="ts">
import { useCourseService } from '@/core/services/course-service';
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
import type { Course } from '@/core/models/Course';

const sessionStore = useSessionStore();
const token = sessionStore.token;
const courseService = useCourseService();
const route = useRoute();
const toast = useToast();
const dt = ref();
const items = ref<Course[]>();
const itemDialog = ref(false);
const importProductDialog = ref(false);
const deleteProductDialog = ref(false);
const deleteProductsDialog = ref(false);
const item = ref<Partial<Course>>({});
const selectedProducts = ref([]);
const submitted = ref(false);
const filters = ref({
  global: { value: null, matchMode: FilterMatchMode.CONTAINS }
});

const {programId} = route.params;

// Init
onMounted(async() => {
  await courseService.getCoursesByProgramId(programId as unknown as number);
  items.value = courseService.courses;
});

// Form Course
const {
  setValues,
  handleSubmit,
  isSubmitting,
  defineField,
  resetForm,
  errors,
} = useForm<Course>({
  initialValues: {
    code: '',
    name: '',
    credits: 0,
    total_hours: 0,
    semester: 1,
  },
  validationSchema: toTypedSchema(
    yup.object({
      id: yup.number().optional(),
      code: yup.string().required(),
      name: yup.string().required(),
      credits: yup.number().min(1).required(),
      total_hours: yup.number().min(1).required(),
      semester: yup.number().min(1).max(6).required(),
    }),
  )
});

const [code, codeProps] = defineField('code', {
  validateOnModelUpdate: false,
});
const [name, nameProps] = defineField('name', {
  validateOnModelUpdate: false,
});
const [credits, creditsProps] = defineField('credits', {
  validateOnModelUpdate: false,
});
const [totalHours, totalHoursProps] = defineField('total_hours', {
  validateOnModelUpdate: false,
});
const [semester, semesterProps] = defineField('semester', {
  validateOnModelUpdate: false,
});

// NewOrUpdate-view
function openNew() {
  item.value = {};
  submitted.value = false;
  itemDialog.value = true;
}
function editProduct(itemSelected: Course) {
  setValues({
    id: itemSelected.id,
    code: itemSelected.code,
    name: itemSelected.name,
    credits: itemSelected.credits,
    total_hours: itemSelected.total_hours,
    semester: itemSelected.semester,
  });
  itemDialog.value = true;
}

// NewOrUpdate-function
const onSubmit = handleSubmit.withControlled(async values => {
  const {id, ...newValues} = values;
  if(!id) {
    await courseService.addCourse({
      ...newValues,
      program_id: programId as unknown as number,
    });
  }
  else {
    await courseService.updateCourse(id, {
      ...newValues,
      program_id: programId as unknown as number,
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
  await courseService.getCoursesByProgramId(programId as unknown as number);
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
function confirmDeleteProduct(itemSelected: Course) {
  item.value = itemSelected;
  deleteProductDialog.value = true;
}
async function deleteProduct() {
  await courseService.deleteCourse(item.value.id!)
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
  await courseService.deleteMultipleCourse(ids);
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
          <Button label="Importar" icon="pi pi-download" severity="secondary" class="mr-2" @click="importProduct()" />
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
        <Column selectionMode="multiple"
          style="width: 3.5rem; min-width: 3.5rem; max-width: 3.5rem;"
          :exportable="false"></Column>
        <Column field="code" header="Codigo" sortable
          style="width: 6.5rem; min-width: 6.5rem; max-width: 6.5rem;"
        ></Column>
        <Column field="name" header="Nombre" sortable
          style="min-width: 12rem"
        ></Column>
        <Column field="credits" header="Creditos" sortable
          style="width: 7.5rem; min-width: 7.5rem; max-width: 7.5rem;"
        ></Column>
        <Column field="total_hours" header="Horas" sortable
          style="width: 6rem; min-width: 6rem; max-width: 6rem;"
        ></Column>
        <Column field="semester" header="Semestre" sortable
          style="width: 7.5rem; min-width: 7.5rem; max-width: 7.5rem;"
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
    <Dialog v-model:visible="itemDialog" :style="{ width: '450px' }" header="Course Details" :modal="true">
      <div class="flex flex-col gap-6">
        <div>
          <label for="code" class="block font-bold mb-3">Codigo</label>
          <InputText id="code" v-model="code" v-bind="codeProps" required="true" autofocus
            :invalid="!!errors.code" fluid />
          <small  class="text-red-500">{{errors.code}}</small>
        </div>
        <div>
          <label for="name" class="block font-bold mb-3">Nombre</label>
          <InputText id="name" v-model="name" v-bind="nameProps" required="true" autofocus
            :invalid="!!errors.name" fluid />
          <small  class="text-red-500">{{errors.name}}</small>
        </div>
        <div>
          <label for="credits" class="block font-bold mb-3">Creditos</label>
          <InputNumber id="credits" v-model="credits" v-bind="creditsProps" required
            inputId="minmax-buttons" mode="decimal" showButtons :min="1" :max="12" autofocus
            :invalid="!!errors.credits" fluid />
          <small  class="text-red-500">{{errors.credits}}</small>
        </div>
        <div>
          <label for="totalHours" class="block font-bold mb-3">Horas</label>
          <InputNumber id="totalHours" v-model="totalHours" v-bind="totalHoursProps" required
            inputId="minmax-buttons" mode="decimal" showButtons :min="1" :max="100" autofocus
            :invalid="!!errors.total_hours" fluid />
          <small  class="text-red-500">{{errors.total_hours}}</small>
        </div>
        <div>
          <label for="semester" class="block font-bold mb-3">Semestre</label>
          <InputNumber id="semester" v-model="semester" v-bind="semesterProps" required
            inputId="minmax-buttons" mode="decimal" showButtons :min="1" :max="6" autofocus
            :invalid="!!errors.semester" fluid />
          <small  class="text-red-500">{{errors.semester}}</small>
        </div>
      </div>
      <template #footer>
        <Button label="Cancel" icon="pi pi-times" text @click="hideDialog" />
        <Button label="Save" :disabled="isSubmitting" icon="pi pi-check" @click="onSubmit()" />
      </template>
    </Dialog>
    <!-- ImportDialog -->
    <Dialog v-model:visible="importProductDialog" :style="{ width: '450px' }" header="Course Details" :modal="true">
      <div class="flex flex-col gap-6">
        <div>
          <label for="name" class="block font-bold mb-3">Documento Excel (XSLX)</label>
          <FileUpload ref="imporFileUploadRef" name="file"
            :url="`http://localhost:8000/api/course/${programId}/import`"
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
