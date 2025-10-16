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
    <InputText type="text" v-model="model!.nombre" class="w-full min-w-56 max-w-full" disabled />
    <InputText type="text" v-model="model!.perfil" class="w-full min-w-56 max-w-full" disabled />
    <InputText type="text" v-model="model!.tipo" class="w-full min-w-56 max-w-full" disabled />
  </div>
</template>
