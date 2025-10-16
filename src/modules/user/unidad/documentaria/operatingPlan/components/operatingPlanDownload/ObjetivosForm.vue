<script setup lang="ts">
import ArrayInput from './ArrayInput.vue';

interface Objetivos {
  objetivos_generales: string[];
  objetivos_especificos: string[];
}

const model = defineModel<Objetivos>();

</script>
<template>
  <ArrayInput label="Objetivos Generales" v-model="model!.objetivos_generales" disabled />
  <ArrayInput label="Objetivos Especificos" v-model="model!.objetivos_especificos" disabled />
</template>

