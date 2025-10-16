<script setup lang="ts">

interface LineaInvestigacionWithDocente {
  docente_nombre: string;
  perfil_docente: string;
  linea_investigacion: string;
}

const model = defineModel<LineaInvestigacionWithDocente>();

</script>
<template>
  <div class="flex flex-row gap-1 w-full">
    <InputText type="text" v-model="model!.docente_nombre" disabled />
    <InputText type="text" v-model="model!.perfil_docente" disabled />
    <Textarea
      auto-resize rows="1"
      type="text" v-model="model!.linea_investigacion" class="grow" disabled />
  </div>
</template>
