<script setup lang="ts">

interface LineaInvestigacionWithDocente {
  docente_nombre: string;
  perfil_docente: string;
  linea_investigacion: string;
}

const model = defineModel<LineaInvestigacionWithDocente>();

</script>
<template>
  <div class="flex flex-row gap-1">
    <InputText type="text" v-model="model!.docente_nombre" />
    <InputText type="text" v-model="model!.perfil_docente" />
    <InputText type="text" v-model="model!.linea_investigacion" class="grow" />
  </div>
</template>
