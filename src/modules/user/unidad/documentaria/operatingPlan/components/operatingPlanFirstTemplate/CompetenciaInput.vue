<script setup lang="ts">

interface Competencia {
  codigo: string;
  descripcion: string;
}

const model = defineModel<Competencia>();

</script>
<template>
  <div class="flex flex-row gap-1">
    <InputText type="text" v-model="model!.codigo" />
    <InputText type="text" v-model="model!.descripcion" class="grow" />
  </div>
</template>
