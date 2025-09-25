<script setup lang="ts">

interface Funcionamiento {
  anio: string;
  ingresantes: number;
  matriculados: number;
  egresados: number;
  graduados: number;
}

const model = defineModel<Funcionamiento>();

</script>
<template>
  <div class="flex flex-row gap-1">
    <InputText type="text" v-model="model!.anio" class="w-32 min-w-32 max-w-32" disabled />
    <InputNumber type="text" v-model="model!.ingresantes" class="w-32 min-w-32 max-w-32" disabled />
    <InputNumber type="text" v-model="model!.matriculados" class="w-32 min-w-32 max-w-32" disabled />
    <InputNumber type="text" v-model="model!.egresados" class="w-32 min-w-32 max-w-32" disabled />
    <InputNumber type="text" v-model="model!.graduados" class="w-32 min-w-32 max-w-32" disabled />
  </div>
</template>
