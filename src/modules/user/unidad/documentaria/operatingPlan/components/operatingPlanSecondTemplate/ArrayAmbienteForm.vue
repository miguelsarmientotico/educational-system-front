<script setup lang="ts">
import AmbienteInput from './AmbienteInput.vue';

interface Ambiente {
  codigo: string;
  programa: string;
  facultad: string;
  local: string;
}

const initialAmbiente = {
  codigo: '',
  programa: '',
  facultad: '',
  local: '',
}

const props = defineProps<{
  modelValue: Ambiente[],
}>();

const emit = defineEmits<{
  (e: 'update:modelValue', value: Ambiente[]): void
}>();

const addItem = () => {
  const newItems = [...props.modelValue, initialAmbiente];
  emit('update:modelValue', newItems);
}

const updateItem = (index: number, value: Ambiente) => {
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
  <div class="flex flex-col overflow-x-auto">
  <div class="flex flex-row gap-1 mt-2 mr-12">
    <InputText type="text" value="Codigo" disabled class="w-32 min-w-32 max-w-32" />
    <InputText type="text" value="Programa" disabled class="w-full min-w-56" />
    <InputText type="text" value="Facultad" disabled class="w-full min-w-56" />
    <InputText type="text" value="Local" disabled class="w-56 min-w-56 max-w-56" />
  </div>
  <div v-for="(item, index) in modelValue" :key="index">
    <div class="flex flex-row items-center gap-2 mt-2">
      <AmbienteInput
        :modelValue="item"
        @update:modelValue="(value) => updateItem(index, value as Ambiente)"
      />
      <Button
        icon="pi pi-times"
        class="flex-none p-button-danger p-button-text"
        @click="removeItem(index)"
      />
    </div>
  </div>
  </div>
</template>
