<script setup lang="ts">

interface AmbienteDestinado {
  ambiente: string;
  facultad: string;
  pabellon: string;
  codigo: string;
  aforo: number;
}

const model = defineModel<AmbienteDestinado>();

</script>
<template>
  <div class="flex flex-row gap-1">
    <Textarea rows="1" autoResize type="text" v-model="model!.ambiente" class="w-full min-w-56" disabled />
    <Textarea rows="1" autoResize type="text" v-model="model!.facultad" class="w-full min-w-56" disabled />
    <Textarea rows="1" autoResize type="text" v-model="model!.pabellon" class="w-full min-w-56" disabled />
    <Textarea rows="1" autoResize type="text" v-model="model!.codigo" class="w-24 min-w-24 max-w-24" disabled />
    <InputNumber fluid v-model="model!.aforo" class="w-24 min-w-24 max-w-24" disabled />
  </div>
</template>
