<script setup lang="ts">
import ArrayInput from './ArrayInput.vue';

interface Beneficios {
  personal: string[];
  laboral: string[];
  formacion_docente: string[];
}

const model = defineModel<Beneficios>();

</script>
<template>
  <ArrayInput label="Beneficios Personales" v-model="model!.personal" disabled />
  <ArrayInput label="Beneficios Laborales" v-model="model!.laboral" disabled />
  <ArrayInput label="Beneficios en Formacion Docente" v-model="model!.formacion_docente" disabled />
</template>

