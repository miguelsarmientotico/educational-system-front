<script setup lang="ts">
import PlanEstudioInput from './PlanEstudioInput.vue';

interface PlanEstudio {
  codigo: string;
  asignatura_nombre: string;
  prerequisitos: string[];
  asignatura_tipo: string;
  creditos: number;
  total_hrs: number;
  presencial_hrs: number;
  virtual_hrs: number;
}

const initialPlanEstudio = {
  codigo: '',
  asignatura_nombre: '',
  prerequisitos: [],
  asignatura_tipo: '',
  creditos: 0,
  total_hrs: 0,
  presencial_hrs: 0,
  virtual_hrs: 0,
}

const props = defineProps<{
  modelValue: PlanEstudio[]
}>();

const emit = defineEmits<{
  (e: 'update:modelValue', value: PlanEstudio[]): void
}>();

const addItem = () => {
  const newItems = [...props.modelValue, initialPlanEstudio];
  emit('update:modelValue', newItems);
}

const updateItem = (index: number, value: PlanEstudio) => {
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
      <InputText type="text" value="Codigo" disabled class="w-24 min-w-24 max-w-24" />
      <InputText type="text" value="Nombre" disabled class="w-32 min-w-32 max-w-32" />
      <InputText type="text" value="Prerequisitos" disabled class="w-32 min-w-32 max-w-32" />
      <InputText type="text" value="Tipo" disabled class="w-32 min-w-32 max-w-32" />
      <InputText type="text" value="Cred." disabled class="w-16 min-w-16 max-w-16" />
      <InputText type="text" value="Hrs." disabled class="w-16 min-w-16 max-w-16" />
      <InputText type="text" value="Presencial" disabled class="w-24 min-w-24 max-w-24" />
      <InputText type="text" value="Virtual" disabled class="w-24 min-w-24 max-w-24" />
    </div>
    <div v-for="(item, index) in modelValue" :key="index">
      <div class="flex flex-row items-center gap-2 mt-2">
        <PlanEstudioInput
          class="grow"
          type="text"
          :modelValue="item"
          @update:modelValue="(value) => updateItem(index, value as PlanEstudio)"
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
