<script setup lang="ts">
import { useProgramService } from '@/core/services/program-service';
import { FilterMatchMode } from '@primevue/core/api';
import { useToast } from 'primevue/usetoast';
import { onMounted, ref } from 'vue';
import { useForm } from 'vee-validate';
import { toTypedSchema } from '@vee-validate/yup'
import * as yup from 'yup';
import * as _ from 'lodash';
import { useRoute, useRouter } from 'vue-router';
import type { FileUploadBeforeSendEvent, FileUploadUploadEvent } from "primevue";
import { useSessionStore } from '@/core/store/session';
import type { Program } from '@/core/models/Program';
import { GradeType, ProgramType } from '@/core/enums/program';

const sessionStore = useSessionStore();
const token = sessionStore.token;
const programService = useProgramService();
const router = useRouter();
const route = useRoute();
const toast = useToast();
const dt = ref();
const items = ref<Program[]>();
const itemDialog = ref(false);
const importItemDialog = ref(false);
const deleteItemDialog = ref(false);
const deleteItemsDialog = ref(false);
const item = ref<Partial<Program>>({});
const selectedItems = ref([]);
const submitted = ref(false);
const filters = ref({
  global: { value: null, matchMode: FilterMatchMode.CONTAINS }
});

const {unitId} = route.params;

const gradeTypeOptions = _.map(GradeType, (key, value) => ({ key, value, }));
const programTypeOptions = _.map(ProgramType, (key, value) => ({ key, value, }));

// Init
onMounted(async() => {
  await programService.getProgramsByUnitId();
  items.value = programService.programs;
});

// Form Program
const {
  setValues,
  handleSubmit,
  isSubmitting,
  defineField,
  resetForm,
  errors,
} = useForm<Program>({
  initialValues: {
    code: '',
    plan_year: '2025',
    name: '',
    grade_name: '',
    grade_type: GradeType.MAESTRIA,
    type: ProgramType.PRESENCIAL,
  },
  validationSchema: toTypedSchema(
    yup.object({
      id: yup.number().optional(),
      code: yup.string().min(2).max(4).required(),
      plan_year: yup.string().length(4).required(),
      name: yup.string().required(),
      grade_name: yup.string().optional(),
      grade_type: yup.string().oneOf(Object.values(GradeType)).required('El Campo es requerido'),
      type: yup.string().oneOf(Object.values(ProgramType)).required('El Campo es requerido'),
    }),
  )
});

const [code, codeProps] = defineField('code', {
  validateOnModelUpdate: false,
});
const [planYear, planYearProps] = defineField('plan_year', {
  validateOnModelUpdate: false,
});
const [name, nameProps] = defineField('name', {
  validateOnModelUpdate: false,
});
const [gradeName, gradeNameProps] = defineField('grade_name', {
  validateOnModelUpdate: false,
});
const [gradeType, gradeTypeProps] = defineField('grade_type', {
  validateOnModelUpdate: false,
});
const [type, typeProps] = defineField('type', {
  validateOnModelUpdate: false,
});

// NewOrUpdate-view
function openNew() {
  item.value = {};
  submitted.value = false;
  itemDialog.value = true;
}
function editItem(itemSelected: Program) {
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
    await programService.addProgram({
      ...newValues,
      unit_id: unitId as unknown as number,
    });
  }
  else {
    await programService.updateProgram(id, {
      ...newValues,
      unit_id: unitId as unknown as number,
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

const upload = async (event: FileUploadUploadEvent) => {
  console.log(event);
  await programService.getProgramsByUnitId(unitId as unknown as number);
  toast.add({ severity: 'info', summary: 'Success', detail: 'File Uploaded', life: 3000 });
};

const importFileUploadRef = ref();
async function importItem() {
  importItemDialog.value = true;
}

async function hideImportItem() {
  if (importFileUploadRef.value) {
    importFileUploadRef.value.clear(); // Método interno de PrimeVue
  }
  importItemDialog.value = false;
}

// DeleteOne
function confirmDeleteItem(itemSelected: Program) {
  item.value = itemSelected;
  deleteItemDialog.value = true;
}
async function deleteItem() {
  await programService.deleteProgram(item.value.id!)
  deleteItemDialog.value = false;
  item.value = {};
  toast.add({ severity: 'success', summary: 'Successful', detail: 'Item Deleted', life: 3000 });
}

// DeleteMultiple
function confirmDeleteSelected() {
  deleteItemsDialog.value = true;
}
async function deleteSelectedItems() {
  const ids: number[] = _.map(selectedItems.value, 'id');
  await programService.deleteMultipleProgram(ids);
  deleteItemsDialog.value = false;
  selectedItems.value = [];
  toast.add({ severity: 'success', summary: 'Successful', detail: 'Items Deleted', life: 3000 });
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
          <!--
          <Button label="New" icon="pi pi-plus" severity="secondary" class="mr-2" @click="openNew" />
          <Button label="Import" icon="pi pi-download" severity="secondary" @click="importItem()" />
          <Button label="Delete" icon="pi pi-trash" severity="secondary"
            @click="confirmDeleteSelected" :disabled="!selectedItems || !selectedItems.length" />
          -->
        </template>
        <template #end>
          <Button label="Export" icon="pi pi-upload" severity="secondary" @click="exportCSV" />
        </template>
      </Toolbar>
      <!-- Table -->
      <DataTable
        ref="dt"
        v-model:selection="selectedItems"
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
            <h4 class="m-0">Programas</h4>
            <!-- Search -->
            <IconField>
              <InputIcon>
                <i class="pi pi-search" />
              </InputIcon>
              <InputText v-model="filters['global'].value" placeholder="Buscar..." />
            </IconField>
          </div>
        </template>
        <!--
        <Column selectionMode="multiple" style="width: 3rem" :exportable="false"></Column>
        -->
        <Column field="code" header="Codigo" sortable
          style="width: 6rem; min-width: 6rem; max-width: 6rem;"
        ></Column>
        <Column field="plan_year" header="Anio" sortable
          style="width: 5rem; min-width: 5rem; max-width: 5rem;"
        ></Column>
        <Column field="name" header="Programa" sortable
          style="min-width: 12rem"
        ></Column>
        <Column field="type" header="Tipo" sortable
          style="width: 7.5rem; min-width: 7.5rem; max-width: 7.5rem;"
        ></Column>
        <Column field="state" header="Estado" sortable
          style="width: 8rem; min-width: 8rem; max-width: 8rem;"
        ></Column>
        <Column :exportable="false"
          style="width: 4.5rem; min-width: 4.5rem; max-width: 4.5rem;"
        >
          <template #body="slotProps">
            <!--
            <Button icon="pi pi-pencil" outlined rounded class="mr-2" @click="editItem(slotProps.data)" />
            <Button icon="pi pi-trash" outlined rounded class="mr-2" severity="danger"
              @click="confirmDeleteItem(slotProps.data)" />
            -->
            <Button icon="pi pi-chevron-right" outlined rounded severity="info"
              @click="()=>router.push({name: 'UnidadDocProgramRedirect', params: { programId: slotProps.data.id}})" />
          </template>
        </Column>
      </DataTable>
    </div>
    <!-- CreateOrUpdate -->
    <Dialog v-model:visible="itemDialog" :style="{ width: '450px' }" header="Program Details" :modal="true">
      <div class="flex flex-col gap-6">
        <div>
          <label for="code" class="block font-bold mb-3">Codigo</label>
          <InputText id="code" v-model="code" v-bind="codeProps" required="true" autofocus
            :invalid="!!errors.code" fluid />
          <small  class="text-red-500">{{errors.code}}</small>
        </div>
        <div>
          <label for="planYear" class="block font-bold mb-3">Anio del Plan de Estudio</label>
          <InputText id="planYear" v-model="planYear" v-bind="planYearProps" required="true" autofocus
            :invalid="!!errors.plan_year" fluid />
          <small  class="text-red-500">{{errors.plan_year}}</small>
        </div>
        <div>
          <label for="name" class="block font-bold mb-3">Nombre del Programa</label>
          <InputText id="name" v-model="name" v-bind="nameProps" required="true" autofocus
            :invalid="!!errors.name" fluid />
          <small  class="text-red-500">{{errors.name}}</small>
        </div>
        <div>
          <label for="gradeName" class="block font-bold mb-3">Nombre del Grado</label>
          <InputText id="gradeName" v-model="gradeName" v-bind="gradeNameProps" required="true" autofocus
            :invalid="!!errors.grade_name" fluid />
          <small  class="text-red-500">{{errors.grade_name}}</small>
        </div>
        <div>
          <label for="gradeType" class="block font-bold mb-3">Tipo de Grado</label>
          <Select id="gradeType" v-model="gradeType" v-bind="gradeTypeProps" editable
            :options="gradeTypeOptions" optionLabel="key" optionValue="value"
            placeholder="Select a GradeType" class="w-full md:w-56" required="true" autofocus
            :invalid="!!errors.grade_type" fluid  />
          <small  class="text-red-500">{{errors.grade_type}}</small>
        </div>
        <div>
          <label for="type" class="block font-bold mb-3">Tipo de Programa</label>
          <Select id="type" v-model="type" v-bind="typeProps" editable
            :options="programTypeOptions" optionLabel="key" optionValue="value"
            placeholder="Select a ProgramType" class="w-full md:w-56" required="true" autofocus
            :invalid="!!errors.type" fluid  />
          <small  class="text-red-500">{{errors.type}}</small>
        </div>
      </div>
      <template #footer>
        <Button label="Cancel" icon="pi pi-times" text @click="hideDialog" />
        <Button label="Save" :disabled="isSubmitting" icon="pi pi-check" @click="onSubmit()" />
      </template>
    </Dialog>
    <!-- ImportDialog -->
    <Dialog v-model:visible="importItemDialog" :style="{ width: '450px' }" header="Program Details" :modal="true">
      <div class="flex flex-col gap-6">
        <div>
          <label for="name" class="block font-bold mb-3">Documento Excel (XSLX)</label>
          <FileUpload ref="imporFileUploadRef" name="file"
            :url="`http://localhost:8000/api/program/${unitId}/import`"
            @before-send="beforeSend" @upload="upload"
            :multiple="false" accept=".xlsx, application/vnd.openxmlformats-officedocument.spreadsheetml.sheet" :maxFileSize="1000000">
            <template #empty>
              <span>Drag and drop files to here to upload.</span>
            </template>
          </FileUpload>
        </div>
      </div>
      <template #footer>
        <Button label="Cancel" icon="pi pi-times" text @click="hideImportItem" />
      </template>
    </Dialog>
    <!-- DeleteOneDialog -->
    <Dialog v-model:visible="deleteItemDialog" :style="{ width: '450px' }" header="Confirm" :modal="true">
      <div class="flex items-center gap-4">
        <i class="pi pi-exclamation-triangle !text-3xl" />
        <span v-if="item"
        >Are you sure you want to delete <b>{{ item.name }}</b
          >?</span
        >
      </div>
      <template #footer>
        <Button label="No" icon="pi pi-times" text @click="deleteItemDialog = false" />
        <Button label="Yes" icon="pi pi-check" @click="deleteItem" />
      </template>
    </Dialog>
    <!-- DeleteMultipleDialog -->
    <Dialog v-model:visible="deleteItemsDialog" :style="{ width: '450px' }" header="Confirm" :modal="true">
      <div class="flex items-center gap-4">
        <i class="pi pi-exclamation-triangle !text-3xl" />
        <span v-if="item">Are you sure you want to delete the selected items?</span>
      </div>
      <template #footer>
        <Button label="No" icon="pi pi-times" text @click="deleteItemsDialog = false" />
        <Button label="Yes" icon="pi pi-check" text @click="deleteSelectedItems" />
      </template>
    </Dialog>
  </div>
</template>
