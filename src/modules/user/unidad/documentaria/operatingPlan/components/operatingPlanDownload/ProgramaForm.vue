<script setup lang="ts">

interface Programa {
  codigo: string;
  nombre: string;
  facultad: string;
  local: string;
}

const model = defineModel<Programa>();

</script>
<template>
  <div class="flex flex-col gap-1">
    <label for="codigo">Codigo del Programa</label>
    <InputText id="codigo" type="text" v-model="model!.codigo" disabled />
  </div>
  <div class="flex flex-col gap-1 mt-2">
    <label for="nombre">Nombre del Programa</label>
    <InputText id="nombre" type="text" v-model="model!.nombre" disabled />
  </div>
  <div class="flex flex-col gap-1 mt-2">
    <label for="nombre">Grado del Programa</label>
    <InputText id="nombre" type="text" v-model="model!.nombre" disabled />
  </div>
  <div class="flex flex-col gap-1 mt-2">
    <label for="facultad">Facultad</label>
    <InputText id="facultad" type="text" v-model="model!.facultad" disabled />
  </div>
  <div class="flex flex-col gap-1 mt-2">
    <label for="local">Local</label>
    <InputText id="local" type="text" v-model="model!.local" disabled />
  </div>
</template>
