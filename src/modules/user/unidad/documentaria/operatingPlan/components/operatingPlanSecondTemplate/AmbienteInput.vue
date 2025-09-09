<script setup lang="ts">

interface Ambiente {
  codigo: string;
  programa: string;
  facultad: string;
  local: string;
}

const model = defineModel<Ambiente>();

</script>
<template>
  <div class="flex flex-row gap-1">
    <InputText type="text" v-model="model!.codigo" />
    <InputText type="text" v-model="model!.programa" />
    <InputText type="text" v-model="model!.facultad" />
    <InputText type="text" v-model="model!.local" />
  </div>
</template>
