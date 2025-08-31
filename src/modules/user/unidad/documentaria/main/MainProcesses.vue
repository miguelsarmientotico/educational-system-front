<script setup lang="ts">
import { useProcessService } from '@/core/services/process-service';
import { FilterMatchMode } from '@primevue/core/api';
import { useToast } from 'primevue/usetoast';
import { onMounted, ref } from 'vue';
import { useDateFormat } from '@vueuse/core';
import * as _ from 'lodash';
import { useRouter } from 'vue-router';
import type { Process } from '@/core/models/Process';

const processService = useProcessService();
const router = useRouter();
const dt = ref();
const items = ref<Process[]>();
const filters = ref({
  global: { value: null, matchMode: FilterMatchMode.CONTAINS }
});

// Init
onMounted(async() => {
  await processService.getProcesses();
  items.value = processService.processes;
});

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
        </template>
        <template #end>
          <Button label="Export" icon="pi pi-upload" severity="secondary" @click="exportCSV" />
        </template>
      </Toolbar>
      <!-- Table -->
      <DataTable
        ref="dt"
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
            <h4 class="m-0">Manage Products</h4>
            <!-- Search -->
            <IconField>
              <InputIcon>
                <i class="pi pi-search" />
              </InputIcon>
              <InputText v-model="filters['global'].value" placeholder="Search..." />
            </IconField>
          </div>
        </template>
        <Column field="phase" header="Fase" sortable style="min-width: 16rem"></Column>
        <Column field="year" header="Anio" sortable style="min-width: 16rem"></Column>
        <Column field="opening_date" header="Apertura" sortable style="min-width: 16rem">
          <template #body="slotProps">
            {{useDateFormat(slotProps.data.opening_date, 'DD-MM-YYYY')}}
          </template>
        </Column>
        <Column field="closing_date" header="Cierre" sortable style="min-width: 16rem">
          <template #body="slotProps">
            {{useDateFormat(slotProps.data.closing_date, 'DD-MM-YYYY')}}
          </template>
        </Column>
        <Column :exportable="false" style="min-width: 12rem">
          <!-- TableOptions -->
          <template #body="slotProps">
            <Button icon="pi pi-chevron-right" outlined rounded severity="info"
              @click="()=>router.push({name: 'UnidadDocProcessRedirect', params: { processId: slotProps.data.id}})" />
          </template>
        </Column>
      </DataTable>
    </div>
  </div>
</template>
