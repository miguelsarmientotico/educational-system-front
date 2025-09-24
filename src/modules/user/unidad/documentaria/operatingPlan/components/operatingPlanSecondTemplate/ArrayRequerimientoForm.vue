<script setup lang="ts">
import RequerimientoInput from './RequerimientoInput.vue';

interface Requerimiento {
  concepto: string;
  cantidad: number;
}

const initialRequerimiento = {
  concepto: '',
  cantidad: 0,
}

const props = defineProps<{
  modelValue: Requerimiento[],
}>();

const emit = defineEmits<{
  (e: 'update:modelValue', value: Requerimiento[]): void
}>();

const addItem = () => {
  const newItems = [...props.modelValue, initialRequerimiento];
  emit('update:modelValue', newItems);
}

const updateItem = (index: number, value: Requerimiento) => {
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
    <InputText type="text" value="Concepto" disabled class="w-full min-w-56 max-w-full" />
    <InputText type="text" value="Cantidad" disabled class="w-36 min-w-36 max-w-36" />
  </div>
  <div v-for="(item, index) in modelValue" :key="index">
    <div class="flex flex-row items-center gap-2 mt-2">
      <RequerimientoInput
        :modelValue="item"
        @update:modelValue="(value) => updateItem(index, value as Requerimiento)"
      />
      <Button
        icon="pi pi-times"
        class="flex-none p-button-danger p-button-text"
        @click="removeItem(index)"
      />
    </div>
  </div>
</template>
