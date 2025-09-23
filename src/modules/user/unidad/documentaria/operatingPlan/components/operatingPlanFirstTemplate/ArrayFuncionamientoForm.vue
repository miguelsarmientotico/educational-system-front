<script setup lang="ts">
import FuncionamientoInput from './FuncionamientoInput.vue';

interface Funcionamiento {
  anio: string;
  ingresantes: string;
  matriculados: string;
  egresados: string;
  graduados: string;
}

const initialFuncionamiento = {
  anio: '',
  ingresantes: '',
  matriculados: '',
  egresados: '',
  graduados: '',
}

const props = defineProps<{
  modelValue: Funcionamiento[],
}>();

const emit = defineEmits<{
  (e: 'update:modelValue', value: Funcionamiento[]): void
}>();

const addItem = () => {
  const newItems = [...props.modelValue, initialFuncionamiento];
  emit('update:modelValue', newItems);
}

const updateItem = (index: number, value: Funcionamiento) => {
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
    <div class="flex flex-row gap-1 mt-2">
      <InputText type="text" value="Anio" disabled class="w-32 min-w-32 max-w-32" />
      <InputText type="text" value="Ingresantes" disabled class="w-32 min-w-32 max-w-32" />
      <InputText type="text" value="Matriculados" disabled class="w-32 min-w-32 max-w-32" />
      <InputText type="text" value="Egresados" disabled class="w-32 min-w-32 max-w-32" />
      <InputText type="text" value="Graduados" disabled class="w-32 min-w-32 max-w-32" />
    </div>
    <div v-for="(item, index) in modelValue" :key="index" >
      <div class="flex flex-row items-center gap-2 mt-2 ">
        <FuncionamientoInput
          class="grow"
          type="text"
          :modelValue="item"
          @update:modelValue="(value) => updateItem(index, value as Funcionamiento)"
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
