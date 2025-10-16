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
    <InputText type="text" v-model="model!.codigo" class="w-32 min-w-32 max-w-32" disabled />
    <Textarea rows="1" autoResize type="text" v-model="model!.programa" class="w-full min-w-56" disabled />
    <Textarea rows="1" autoResize type="text" v-model="model!.facultad" class="w-full min-w-56" disabled />
    <Textarea rows="1" autoResize type="text" v-model="model!.local" class="w-56 min-w-56 max-w-56" disabled />
  </div>
</template>
