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
    <InputText type="text" v-model="model!.codigo" class="w-24 min-w-24 max-w-24" disabled />
    <InputText type="text" v-model="model!.asignatura_nombre" class="w-32 min-w-32 max-w-32"
      disabled />
    <Chips
      v-model="model!.prerequisitos"
      id="emails"
      separator="," :addOnBlur="true" :allowDuplicate="false"
      class="w-32 min-w-32 max-w-32"
      disabled
    />
    <InputText type="text" v-model="model!.asignatura_tipo" class="w-32 min-w-32 max-w-32" disabled
    />
    <InputNumber v-model="model!.creditos" fluid class="w-16 min-w-16 max-w-16" disabled />
    <InputNumber v-model="model!.total_hrs" fluid class="w-16 min-w-16 max-w-16" disabled />
    <InputNumber v-model="model!.presencial_hrs" fluid class="w-24 min-w-24 max-w-24" disabled />
    <InputNumber v-model="model!.virtual_hrs" fluid class="w-24 min-w-24 max-w-24" disabled />
  </div>
</template>
