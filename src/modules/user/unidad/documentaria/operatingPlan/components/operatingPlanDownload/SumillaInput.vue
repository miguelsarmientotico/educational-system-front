<script setup lang="ts">

interface Sumilla {
  asignatura: string;
  sumilla: string;
}

const model = defineModel<Sumilla>();

</script>
<template>
  <div class="flex flex-col gap-1 w-full">
    <label for="asignatura">Nombre de la Asignatura</label>
    <Textarea rows="1" auto-resize id="asignatura" type="text" v-model="model!.asignatura" disabled />
    <label for="descripcion">Descripcion</label>
    <Textarea rows="1" auto-resize id="descripcion" v-model="model!.sumilla" disabled />
  </div>
</template>
