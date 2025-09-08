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
  <InputText type="text" v-model="model!.anio" />
  <InputNumber fluid  v-model="model!.porcentaje"/>
  <InputText type="text" v-model="model!.semestre" />
  <InputNumber fluid  v-model="model!.estudiantes"/>
</template>
