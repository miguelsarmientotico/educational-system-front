<script setup lang="ts">
import ArrayInput from './ArrayInput.vue';

interface FODA {
  fortalezas: string[];
  oportunidades: string[];
  amenazas: string[];
  debilidades: string[];
}

const model = defineModel<FODA>();

</script>
<template>
  <ArrayInput label="Fortalezas" v-model="model!.fortalezas" disabled />
  <ArrayInput label="Oportunidades" v-model="model!.oportunidades" disabled />
  <ArrayInput label="Debilidades" v-model="model!.debilidades" disabled />
  <ArrayInput label="Amenazas" v-model="model!.amenazas" disabled />
</template>

