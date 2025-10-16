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
    <InputText type="text" v-model="model!.semestre_asignatura" class="w-32 min-w-32 max-w-32"
      disabled />
    <InputText type="text" v-model="model!.codigo_asignatura" class="w-32 min-w-32 max-w-32"
      disabled />
    <InputText type="text" v-model="model!.nombre_asignatura" class="w-32 min-w-32 max-w-32"
      disabled />
    <DatePicker v-model="model!.fecha_inicio" dateFormat="dd/mm/yy" class="w-32 min-w-32 max-w-32"
      disabled />
    <DatePicker v-model="model!.fecha_fin" dateFormat="dd/mm/yy" class="w-32 min-w-32 max-w-32"
      disabled />
    <InputText type="text" v-model="model!.nombre_docente" class="w-32 min-w-32 max-w-32" disabled
    />
  </div>
</template>
