<script setup lang="ts">

interface Sumilla {
  asignatura: string;
  sumilla: string;
}

const model = defineModel<Sumilla>();

</script>
<template>
  <div class="flex flex-col gap-1">
    <label for="asignatura">Nombre de la Asignatura</label>
    <InputText id="asignatura" type="text" v-model="model!.asignatura" />
    <label for="descripcion">Descripcion</label>
    <Textarea id="descripcion" v-model="model!.sumilla" rows="5" />
  </div>
</template>
