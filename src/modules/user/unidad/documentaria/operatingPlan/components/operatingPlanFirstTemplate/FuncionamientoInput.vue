<script setup lang="ts">

interface Funcionamiento {
  anio: string;
  ingresantes: string;
  matriculados: string;
  egresados: string;
  graduados: string;
}

const model = defineModel<Funcionamiento>();

</script>
<template>
  <div class="flex flex-row gap-1">
    <InputText type="text" v-model="model!.anio" />
    <InputText type="text" v-model="model!.ingresantes" />
    <InputText type="text" v-model="model!.matriculados" />
    <InputText type="text" v-model="model!.egresados" />
    <InputText type="text" v-model="model!.graduados" />
  </div>
</template>
