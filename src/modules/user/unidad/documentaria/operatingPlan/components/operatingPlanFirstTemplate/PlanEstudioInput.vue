<script setup lang="ts">

interface PlanEstudio {
  codigo: string
  asignatura_nombre: string
  prerequisitos: string[]
  asignatura_tipo: string
  creditos: number
  total_hrs: number
  presencial_hrs: number
  virtual_hrs: number
}

const model = defineModel<PlanEstudio>();

</script>
<template>
  <div class="flex flex-row gap-1">
    <InputText type="text" v-model="model!.codigo" />
    <InputText type="text" v-model="model!.asignatura_nombre" />
    <InputText type="text" v-model="model!.asignatura_nombre" />
    <InputText type="text" v-model="model!.asignatura_tipo" />
    <InputNumber v-model="model!.creditos" fluid />
    <InputNumber v-model="model!.total_hrs" fluid />
    <InputNumber v-model="model!.presencial_hrs" fluid />
    <InputNumber v-model="model!.virtual_hrs" fluid />
  </div>
</template>
