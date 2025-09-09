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
    <InputText type="text" v-model="model!.ambiente" />
    <InputText type="text" v-model="model!.facultad" />
    <InputText type="text" v-model="model!.pabellon" />
    <InputText type="text" v-model="model!.codigo" />
    <InputNumber fluid v-model="model!.aforo" />
  </div>
</template>
