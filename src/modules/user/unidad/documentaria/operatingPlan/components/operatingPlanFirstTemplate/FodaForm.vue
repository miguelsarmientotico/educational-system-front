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
  <ArrayInput label="Fortalezas" v-model="model!.fortalezas" />
  <ArrayInput label="Oportunidades" v-model="model!.oportunidades" />
  <ArrayInput label="Debilidades" v-model="model!.debilidades" />
  <ArrayInput label="Amenazas" v-model="model!.amenazas" />
</template>

