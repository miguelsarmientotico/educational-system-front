<script setup lang="ts">
import { useUserService } from '@/core/services/user-service';
import { FilterMatchMode } from '@primevue/core/api';
import { useToast } from 'primevue/usetoast';
import { onMounted, ref } from 'vue';
import { useForm } from 'vee-validate';
import { toTypedSchema } from '@vee-validate/yup'
import * as yup from 'yup';
import * as _ from 'lodash';
import { Role } from '@/core/enums/role';
import { User } from '@/core/models/User';

const userService = useUserService();

const {
  setValues,
  handleSubmit,
  isSubmitting,
  defineField,
  resetForm,
  errors,
} = useForm<User>({
  initialValues: {
    name: '',
    email: '',
  },
  validationSchema: toTypedSchema(
    yup.object({
      id: yup.number().optional(),
      name: yup.string().required('El Campo es requerido'),
      email: yup.string().email().required('El Campo es requerido'),
    }),
  )
});
const [name, nameProps] = defineField('name', {
  validateOnModelUpdate: false,
});
const [email, emailProps] = defineField('email', {
  validateOnModelUpdate: false,
});

const onSubmit = handleSubmit.withControlled(async values => {
  const {id, ...newValues} = values;
  if(!id) {
    await userService.addUser({
      ...newValues,
      role: Role.EscuelaAdmin,
    });
  }
  else {
    await userService.updateUser(id, newValues);
  }
  resetForm();
  productDialog.value = false;
})

onMounted(async() => {
  await userService.getUsers();
  products.value = userService.users;
});

const toast = useToast();
const dt = ref();
const products = ref();
const productDialog = ref(false);
const deleteProductDialog = ref(false);
const deleteProductsDialog = ref(false);
const product = ref<Partial<User>>({});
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
    email: prod.email,
  });
  productDialog.value = true;
}

function confirmDeleteProduct(prod) {
  product.value = prod;
  deleteProductDialog.value = true;
}

async function deleteProduct() {
  await userService.deleteUser(product.value.id)
  deleteProductDialog.value = false;
  product.value = {};
  toast.add({ severity: 'success', summary: 'Successful', detail: 'Product Deleted', life: 3000 });
}

function exportCSV() {
  dt.value.exportCSV();
}

</script>

<template>
  <div>
    <div class="card">
      <Toolbar class="mb-6">
        <template #start>
          <Button label="Nuevo" icon="pi pi-plus" severity="secondary" class="mr-2" @click="openNew" />
          <!--
          <Button label="Delete" icon="pi pi-trash" severity="secondary" @click="confirmDeleteSelected" :disabled="!selectedProducts || !selectedProducts.length" />
          -->
        </template>

        <template #end>
          <Button label="Exportar" icon="pi pi-upload" severity="secondary" @click="exportCSV($event)" />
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
        currentPageReportTemplate="Mostrando del {first} al {last} de {totalRecords} usuarios"
      >
        <template #header>
          <div class="flex flex-wrap gap-2 items-center justify-between">
            <h4 class="m-0">Usuarios</h4>
            <IconField>
              <InputIcon>
                <i class="pi pi-search" />
              </InputIcon>
              <InputText v-model="filters['global'].value" placeholder="Search..." />
            </IconField>
          </div>
        </template>

        <Column field="name" header="Nombre" sortable style="width: 26rem; min-width: 18rem; max-width: 26rem;"></Column>
        <Column field="email" header="Correo Electronico" sortable style="width: 16rem; min-width: 16rem; max-width: 16rem;"></Column>
        <Column field="role" header="Rol" sortable style="width: 10rem; max-width: 10rem; min-width: 10rem;"></Column>
        <Column :exportable="false" style="width: 7.5rem; min-width: 3rem; max-width: 7.5rem;">
          <template #body="slotProps">
            <Button icon="pi pi-pencil" outlined rounded class="mr-2" @click="editProduct(slotProps.data)" />
            <Button icon="pi pi-trash" outlined rounded severity="danger"
              @click="confirmDeleteProduct(slotProps.data)" />
          </template>
        </Column>
      </DataTable>
    </div>

    <Dialog v-model:visible="productDialog" :style="{ width: '450px' }" header="User Details" :modal="true">
      <div class="flex flex-col gap-6">
        <div>
          <label for="name" class="block font-bold mb-3">Nombre</label>
          <InputText id="name" v-model="name" v-bind="nameProps" required="true" autofocus
            :invalid="!!errors.name" fluid />
          <small  class="text-red-500">{{errors.name}}</small>
          <label for="email" class="block font-bold mb-3">Correo Electronico</label>
          <InputText id="email" v-model="email" v-bind="emailProps" required="true" autofocus
            :invalid="!!errors.email" fluid />
          <small  class="text-red-500">{{errors.email}}</small>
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
  </div>
</template>
