<script setup lang="ts">
import FuncionamientoInput from './FuncionamientoInput.vue';

interface Funcionamiento {
  anio: string;
  ingresantes: number;
  matriculados: number;
  egresados: number;
  graduados: number;
}

const initialFuncionamiento = {
  anio: '',
  ingresantes: 0,
  matriculados: 0,
  egresados: 0,
  graduados: 0,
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
          :modelValue="item"
        />
      </div>
    </div>
  </div>
</template>
