<script setup lang="ts">
import { useOperatingPlanFirstTemplateService } from '@/core/services/operatingPlanFirstTemplate-service';
import { computed } from 'vue';

const operatingPlanFirstTemplateService = useOperatingPlanFirstTemplateService();

interface AsignaturaWithCompetencias {
  semestre: number;
  nombre: string;
  competencias: string[];
}

const competencias = computed(() => {
  if(operatingPlanFirstTemplateService.operatingPlanFirstTemplate.section_2_7_competencias){
    console.log('opciones', operatingPlanFirstTemplateService.operatingPlanFirstTemplate.section_2_7_competencias);
    return operatingPlanFirstTemplateService.operatingPlanFirstTemplate.section_2_7_competencias;
  }
  else {
    return [];
  }
});

const model = defineModel<AsignaturaWithCompetencias>();

</script>
<template>
  <div class="flex flex-row gap-1">
    <InputNumer type="text" v-model="model!.semestre" class="w-24 min-w-24 max-w-24" disabled />
    <InputText type="text" v-model="model!.nombre" class="w-92 min-w-92 max-w-92" disabled />
    <MultiSelect v-model="model!.competencias" display="chip" filter
      placeholder="Select Competencias"
      :maxSelectedLabels="5" class="w-92 min-w-92 max-w-92"
      :options="competencias"
      optionLabel="codigo"
      optionValue="codigo"
      disabled
    />
  </div>
</template>
