<script setup lang="ts">
import FlujoIngresoInput from './FlujoIngresoInput.vue';

interface Ingreso {
  anio: string;
  semestre: string;
  monto: number;
}

interface FlujoIngreso {
  concepto: string;
  cantidad: number;
  monto_personal: number;
  ingresos: Ingreso[];
}

const initialFlujoIngreso = {
  concepto: '',
  cantidad: 0,
  monto_personal: 0,
  instrumentos: [],
}

const props = defineProps<{
  modelValue: FlujoIngreso[]
}>();

const emit = defineEmits<{
  (e: 'update:modelValue', value: FlujoIngreso[]): void
}>();

const addItem = () => {
  const newItems = [...props.modelValue, initialFlujoIngreso];
  emit('update:modelValue', newItems);
}

const updateItem = (index: number, value: FlujoIngreso) => {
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
  <div v-for="(item, index) in modelValue" :key="index">
    <div class="flex flex-row items-center gap-2 mt-2 ">
      <FlujoIngresoInput
        class="grow"
        type="text"
        :modelValue="item"
        @update:modelValue="(value) => updateItem(index, value as FlujoIngreso)"
      />
      <Button
        icon="pi pi-times"
        class="flex-none p-button-danger p-button-text"
        @click="removeItem(index)"
      />
    </div>
  </div>
</template>
