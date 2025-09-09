<script setup lang="ts">

interface PerfilDocente {
  nombre: string;
  perfil: string;
  tipo: string;
}

const model = defineModel<PerfilDocente>();

</script>
<template>
  <div class="flex flex-row gap-1">
    <InputText type="text" v-model="model!.nombre" />
    <InputText type="text" v-model="model!.perfil" />
    <InputText type="text" v-model="model!.tipo" />
  </div>
</template>
