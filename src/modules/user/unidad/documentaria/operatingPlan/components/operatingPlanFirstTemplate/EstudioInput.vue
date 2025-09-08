<script setup lang="ts">

interface Estudio {
  codigo_asignatura: string;
  nombre_asignatura: string;
  semestre_asignatura: string;
  nombre_docente: string;
  fecha_inicio: Date;
  fecha_fin: Date;
}

const model = defineModel<Estudio>();

</script>
<template>
  <div class="flex flex-row gap-1">
    <InputText type="text" v-model="model!.semestre_asignatura" />
    <InputText type="text" v-model="model!.codigo_asignatura" />
    <InputText type="text" v-model="model!.nombre_asignatura" />
    <DatePicker v-model="model!.fecha_inicio" dateFormat="dd/mm/yy" />
    <DatePicker v-model="model!.fecha_fin" dateFormat="dd/mm/yy" />
    <InputText type="text" v-model="model!.nombre_docente" />
  </div>
</template>
