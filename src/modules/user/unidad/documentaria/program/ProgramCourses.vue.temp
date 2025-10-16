<script setup lang="ts">
import { FilterMatchMode } from '@primevue/core/api';
import { useToast } from 'primevue/usetoast';
import { onMounted, ref } from 'vue';
import { useForm } from 'vee-validate';
import { toTypedSchema } from '@vee-validate/yup'
import * as yup from 'yup';
import * as _ from 'lodash';
import type { Course } from '@/core/models/Course';
import { useCourseService } from '@/core/services/course-service';
import { useRoute, useRouter } from 'vue-router';

const courseService = useCourseService();
const route = useRoute();
const router = useRouter();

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
      code: yup.string().required('El Campo es requerido'),
      name: yup.string().required('El Campo es requerido'),
      credits: yup.number().min(1).required('El Campo es requerido'),
      total_hours: yup.number().min(1).required('El Campo es requerido'),
      semester: yup.number().min(1).max(6).required('El Campo es requerido'),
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

const onSubmit = handleSubmit.withControlled(async values => {
  const {id, ...newValues} = values;
  console.log(values);
  if(!id) {
    //await courseService.addCourse(newValues);
  }
  else {
    //await courseService.updateCourse(id, newValues);
  }
  //resetForm();
  //productDialog.value = false;
})

onMounted(async() => {
  const {programId} = route.params;
  await courseService.getCoursesByUnitId(programId as unknown as number);
  products.value = courseService.courses;
});

const toast = useToast();
const dt = ref();
const products = ref();
const productDialog = ref(false);
const deleteProductDialog = ref(false);
const deleteProductsDialog = ref(false);
const product = ref({});
const selectedProducts = ref([]);
const filters = ref({
  global: { value: null, matchMode: FilterMatchMode.CONTAINS }
});
const submitted = ref(false);

function openNew() {
  product.value = {};
  submitted.value = false;
  productDialog.value = true;
}

function hideDialog() {
  resetForm();
  productDialog.value = false;
  submitted.value = false;
}

function editProduct(prod) {
  setValues({
    id: prod.id,
    name: prod.name,
  });
  productDialog.value = true;
}

function confirmDeleteProduct(prod) {
  product.value = prod;
  deleteProductDialog.value = true;
}

async function deleteProduct() {
  await courseService.deleteCourse(product.value.id)
  deleteProductDialog.value = false;
  product.value = {};
  toast.add({ severity: 'success', summary: 'Successful', detail: 'Product Deleted', life: 3000 });
}

function exportCSV() {
  dt.value.exportCSV();
}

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

</script>

<template>
  <div>
    <div class="card">
      <Toolbar class="mb-6">
        <template #start>
          <Button label="New" icon="pi pi-plus" severity="secondary" class="mr-2" @click="openNew" />
          <Button label="Delete" icon="pi pi-trash" severity="secondary" @click="confirmDeleteSelected" :disabled="!selectedProducts || !selectedProducts.length" />
        </template>

        <template #end>
          <Button label="Export" icon="pi pi-upload" severity="secondary" @click="exportCSV($event)" />
        </template>
      </Toolbar>

      <DataTable
        ref="dt"
        v-model:selection="selectedProducts"
        :value="products"
        dataKey="id"
        :paginator="true"
        :rows="10"
        :filters="filters"
        paginatorTemplate="FirstPageLink PrevPageLink PageLinks NextPageLink LastPageLink CurrentPageReport RowsPerPageDropdown"
        :rowsPerPageOptions="[5, 10, 25]"
        currentPageReportTemplate="Showing {first} to {last} of {totalRecords} products"
      >
        <template #header>
          <div class="flex flex-wrap gap-2 items-center justify-between">
            <h4 class="m-0">Cursos</h4>
            <IconField>
              <InputIcon>
                <i class="pi pi-search" />
              </InputIcon>
              <InputText v-model="filters['global'].value" placeholder="Search..." />
            </IconField>
          </div>
        </template>

        <Column selectionMode="multiple" style="width: 3rem" :exportable="false"></Column>
        <Column field="code" header="Codigo" sortable style="min-width: 4rem"></Column>
        <Column field="name" header="Nombre" sortable style="min-width: 16rem"></Column>
        <Column field="credits" header="Creditos" sortable style="min-width: 16rem"></Column>
        <Column field="totalHours" header="Horas" sortable style="min-width: 16rem"></Column>
        <Column field="semester" header="Semestre" sortable style="min-width: 16rem"></Column>
        <Column :exportable="false" style="min-width: 12rem">
          <template #body="slotProps">
            <Button icon="pi pi-pencil" outlined rounded class="mr-2" @click="editProduct(slotProps.data)" />
            <Button icon="pi pi-trash" outlined rounded class="mr-2" severity="danger"
              @click="confirmDeleteProduct(slotProps.data)" />
            <Button icon="pi pi-chevron-right" outlined rounded severity="info"
              @click="()=>router.push({name: 'EscuelaDocUnitRedirect', params: { unitId: slotProps.data.id}})" />
          </template>
        </Column>
      </DataTable>
    </div>

    <Dialog v-model:visible="productDialog" :style="{ width: '450px' }" header="Course Details" :modal="true">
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

    <Dialog v-model:visible="deleteProductDialog" :style="{ width: '450px' }" header="Confirm" :modal="true">
      <div class="flex items-center gap-4">
        <i class="pi pi-exclamation-triangle !text-3xl" />
        <span v-if="product"
        >Are you sure you want to delete <b>{{ product.name }}</b
          >?</span
        >
      </div>
      <template #footer>
        <Button label="No" icon="pi pi-times" text @click="deleteProductDialog = false" />
        <Button label="Yes" icon="pi pi-check" @click="deleteProduct" />
      </template>
    </Dialog>

    <Dialog v-model:visible="deleteProductsDialog" :style="{ width: '450px' }" header="Confirm" :modal="true">
      <div class="flex items-center gap-4">
        <i class="pi pi-exclamation-triangle !text-3xl" />
        <span v-if="product">Are you sure you want to delete the selected products?</span>
      </div>
      <template #footer>
        <Button label="No" icon="pi pi-times" text @click="deleteProductsDialog = false" />
        <Button label="Yes" icon="pi pi-check" text @click="deleteSelectedProducts" />
      </template>
    </Dialog>
  </div>
</template>
