<script setup lang="ts">

interface EstudianteSemestre {
  anio: string;
  porcentaje: number;
  semestre: string;
  estudiantes: number;
}

const model = defineModel<EstudianteSemestre>();

</script>
<template>
  <InputText type="text" v-model="model!.anio" disabled />
  <InputNumber fluid  v-model="model!.porcentaje" disabled />
  <InputText type="text" v-model="model!.semestre" disabled />
  <InputNumber fluid  v-model="model!.estudiantes" disabled />
</template>
