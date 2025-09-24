<script setup lang="ts">
import CompetenciaInput from './CompetenciaInput.vue';

interface Competencia {
  codigo: string;
  descripcion: string;
}

const initialCompetencia = {
  codigo: '',
  descripcion: '',
}

const props = defineProps<{
  modelValue: Competencia[],
}>();

const emit = defineEmits<{
  (e: 'update:modelValue', value: Competencia[]): void
}>();

const addItem = () => {
  const newItems = [...props.modelValue, initialCompetencia];
  emit('update:modelValue', newItems);
}

const updateItem = (index: number, value: Competencia) => {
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
  <div class="flex flex-row gap-1 mt-2 mr-12">
    <InputText type="text" value="Codigo" disabled class="w-36 min-w-36 max-w-36" />
    <InputText type="text" value="Descripcion" disabled class="w-full min-w-52 max-w-full" />
  </div>
  <div v-for="(item, index) in modelValue" :key="index">
    <div class="flex flex-row items-center gap-2 mt-2">
      <CompetenciaInput
        class="grow"
        type="text"
        :modelValue="item"
        @update:modelValue="(value) => updateItem(index, value as Competencia)"
      />
      <Button
        icon="pi pi-times"
        class="flex-none p-button-danger p-button-text"
        @click="removeItem(index)"
      />
    </div>
  </div>
</template>
