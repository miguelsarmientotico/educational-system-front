<script setup lang="ts">
import AsignaturaWithCompetenciasInput from './AsignaturaWithCompetenciasInput.vue';

interface AsignaturaWithCompetencias {
  semestre: string;
  nombre: string;
  competencias: string[];
}

const initialAsignaturaWithCompetencias = {
  semestre: '',
  nombre: '',
  competencias: [],
}

const props = defineProps<{
  modelValue: AsignaturaWithCompetencias[],
}>();

const emit = defineEmits<{
  (e: 'update:modelValue', value: AsignaturaWithCompetencias[]): void
}>();

const addItem = () => {
  const newItems = [...props.modelValue, initialAsignaturaWithCompetencias];
  emit('update:modelValue', newItems);
}

const updateItem = (index: number, value: AsignaturaWithCompetencias) => {
  const newItems = [...props.modelValue];
  newItems[index] = value;
  emit('update:modelValue', newItems);
}

const removeItem = (index: number) => {
  const newItems = props.modelValue.filter((_, i) => i !== index);
  emit('update:modelValue', newItems);
}
</script>

<template>
  <div class="flex flex-row justify-start items-center gap-4 mt-2">
    <Button label="Agregar" icon="pi pi-plus" iconPos="right" @click="addItem"/>
  </div>
  <div class="flex flex-row gap-1 mt-2">
    <InputText type="text" value="Semestre" disabled class="w-24 min-w-24 max-w-24" />
    <InputText type="text" value="Asignatura" disabled class="w-92 min-w-92 max-w-92" />
    <InputText type="text" value="Competencias" disabled class="w-92 min-w-92 max-w-92" />
  </div>
  <div v-for="(item, index) in modelValue" :key="index">
    <div class="flex flex-row items-center gap-2 mt-2">
      <AsignaturaWithCompetenciasInput
        class="grow"
        type="text"
        :modelValue="item"
        @update:modelValue="(value) => updateItem(index, value as AsignaturaWithCompetencias)"
      />
      <Button
        icon="pi pi-times"
        class="flex-none p-button-danger p-button-text"
        @click="removeItem(index)"
      />
    </div>
  </div>
</template>
