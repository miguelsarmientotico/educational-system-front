<script setup lang="ts">

interface Requerimiento {
  concepto: string;
  cantidad: number;
}

const model = defineModel<Requerimiento>();

</script>
<template>
  <div class="flex flex-row gap-1">
    <InputText type="text" v-model="model!.concepto" class="w-full min-w-56 max-w-full" disabled />
    <InputNumber fluid v-model="model!.cantidad" class="w-36 min-w-36 max-w-36" disabled />
  </div>
</template>
