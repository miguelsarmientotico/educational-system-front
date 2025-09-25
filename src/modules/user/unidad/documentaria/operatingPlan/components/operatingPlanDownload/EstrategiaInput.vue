<script setup lang="ts">
import ArrayInput from './ArrayInput.vue';


interface Estrategia {
  estrategia: string
  instrumentos: string[]
}

const model = defineModel<Estrategia>();

</script>
<template>
  <div class="flex flex-col gap-1 m-2 border-1 p-4">
    <label for="estrategia">Nombre de la Estrategia</label>
    <InputText id="estrategia" type="text" v-model="model!.estrategia" disabled />
    <ArrayInput label="Instrumentos" v-model="model!.instrumentos" disabled />
  </div>
</template>
