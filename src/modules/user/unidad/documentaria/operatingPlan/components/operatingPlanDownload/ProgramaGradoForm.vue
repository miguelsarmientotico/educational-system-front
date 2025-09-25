<script setup lang="ts">

interface Programa {
  nombre_programa: string;
  denominacion_grado: string;
}

const model = defineModel<Programa>();

</script>
<template>
  <div class="flex flex-col gap-1">
    <label for="nombre_programa">Nombre Programa</label>
    <InputText id="nombre_programa" type="text" v-model="model!.nombre_programa" disabled />
  </div>
  <div class="flex flex-col gap-1 mt-2">
    <label for="denominacion_grado">Denominacion Grado</label>
    <InputText id="denominacion_grado" type="text" v-model="model!.denominacion_grado" disabled />
  </div>
</template>
