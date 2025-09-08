<script setup lang="ts">

interface AsignaturaWithCompetencias {
  semestre: string;
  nombre: string;
  competencias: string[];
}

const model = defineModel<AsignaturaWithCompetencias>();

</script>
<template>
  <div class="flex flex-row gap-1">
    <InputText type="text" v-model="model!.semestre" />
    <InputText type="text" v-model="model!.nombre" />
    <MultiSelect v-model="model!.competencias" display="chip" :options="cities" optionLabel="name" filter placeholder="Select Cities"
      :maxSelectedLabels="3" class="w-full md:w-80" />
  </div>
</template>
