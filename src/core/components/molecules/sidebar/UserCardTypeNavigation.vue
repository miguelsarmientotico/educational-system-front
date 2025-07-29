<script setup lang="ts">
import { ref } from 'vue';
const value = ref('Documentaria');
const options = ref(['Documentaria', 'Operativa']);
</script>
<template>
    <div class="user-card-type-navigation card">
      <SelectButton v-model="value" :options="options" />
    </div>
</template>
<style scoped lang="css">
.user-card-type-navigation {
  max-width: 20rem;
}
</style>
