<script setup lang="ts">
//import { ProductService } from '@demo/service/ProductService';
import { FilterMatchMode } from '@primevue/core/api';
import { useToast } from 'primevue/usetoast';
import { onMounted, ref } from 'vue';
import { useDateFormat } from '@vueuse/core';
import { useForm } from 'vee-validate';
import { toTypedSchema } from '@vee-validate/yup'
import * as yup from 'yup';
import * as _ from 'lodash';
import type { Program } from '@/core/models/Program';
import { GradeType, ProgramState, ProgramType } from '@/core/enums/program';
import { useProgramService } from '@/core/services/program-service';
import { useRoute, useRouter } from 'vue-router';

const programService = useProgramService();
const route = useRoute();
const router = useRouter();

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
      plan_year: yup.string().required('El Campo es requerido'),
      name: yup.string().required('El Campo es requerido'),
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

const onSubmit = handleSubmit.withControlled(async values => {
  const {id, ...newValues} = values;
  console.log(values);
  if(!id) {
    //await programService.addProgram(newValues);
  }
  else {
    //await programService.updateProgram(id, newValues);
  }
  //resetForm();
  //productDialog.value = false;
})

onMounted(async() => {
  const {unitId} = route.params;
  await programService.getProgramsByUnitId(unitId as unknown as number);
  products.value = programService.programs;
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
  await programService.deleteProgram(product.value.id)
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
  await programService.deleteMultipleProgram(ids);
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
            <h4 class="m-0">Programas</h4>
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
        <Column field="plan_year" header="Anio" sortable style="min-width: 4rem"></Column>
        <Column field="name" header="Nombre" sortable style="min-width: 16rem"></Column>
        <Column field="type" header="Tipo" sortable style="min-width: 16rem"></Column>
        <Column field="state" header="Estado" sortable style="min-width: 16rem"></Column>
        <Column :exportable="false" style="min-width: 12rem">
          <template #body="slotProps">
            <Button icon="pi pi-pencil" outlined rounded class="mr-2" @click="editProduct(slotProps.data)" />
            <Button icon="pi pi-trash" outlined rounded class="mr-2" severity="danger"
              @click="confirmDeleteProduct(slotProps.data)" />
            <Button icon="pi pi-chevron-right" outlined rounded severity="info"
              @click="()=>router.push({name: 'EscuelaDocProgramRedirect', params: { programId: slotProps.data.id}})" />
          </template>
        </Column>
      </DataTable>
    </div>

    <Dialog v-model:visible="productDialog" :style="{ width: '450px' }" header="Program Details" :modal="true">
      <div class="flex flex-col gap-6">
        <div>
          <label for="code" class="block font-bold mb-3">Codigo</label>
          <InputText id="code" v-model="code" v-bind="codeProps" required="true" autofocus
            :invalid="!!errors.code" fluid />
          <small  class="text-red-500">{{errors.code}}</small>
        </div>
        <div>
          <label for="planYear" class="block font-bold mb-3">Codigo</label>
          <InputText id="planYear" v-model="planYear" v-bind="planYearProps" required="true" autofocus
            :invalid="!!errors.plan_year" fluid />
          <small  class="text-red-500">{{errors.plan_year}}</small>
        </div>
        <div>
          <label for="name" class="block font-bold mb-3">Nombre</label>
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
          <InputText id="gradeType" v-model="gradeType" v-bind="gradeTypeProps" required="true" autofocus
            :invalid="!!errors.grade_type" fluid />
          <small  class="text-red-500">{{errors.grade_type}}</small>
        </div>
        <div>
          <label for="type" class="block font-bold mb-3">Tipo de Programa</label>
          <InputText id="type" v-model="type" v-bind="typeProps" required="true" autofocus
            :invalid="!!errors.type" fluid />
          <small  class="text-red-500">{{errors.type}}</small>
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
