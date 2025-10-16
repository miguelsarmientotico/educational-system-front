<script setup lang="ts">

interface Competencia {
  codigo: string;
  descripcion: string;
}

const model = defineModel<Competencia>();

</script>
<template>
  <div class="flex flex-row gap-1">
    <InputText type="text" v-model="model!.codigo" class="w-36 min-w-36 max-w-36" />
    <InputText type="text" v-model="model!.descripcion" class="w-full min-w-52 max-w-full" />
  </div>
</template>
