<script setup lang="ts">

interface Requerimiento {
  concepto: string;
  cantidad: number;
}

const model = defineModel<Requerimiento>();

</script>
<template>
  <div class="flex flex-row gap-1">
    <InputText type="text" v-model="model!.concepto" />
    <InputNumber fluid v-model="model!.cantidad" />
  </div>
</template>
