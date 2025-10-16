<script setup lang="ts">
import EstudioInput from './EstudioInput.vue';

interface Estudio {
  codigo_asignatura: string;
  nombre_asignatura: string;
  semestre_asignatura: string;
  nombre_docente: string;
  fecha_inicio: Date;
  fecha_fin: Date;
}

const initialEstudio = {
  codigo_asignatura: '',
  nombre_asignatura: '',
  semestre_asignatura: '',
  nombre_docente: '',
  fecha_inicio:  new Date(),
  fecha_fin: new Date(),
}

const props = defineProps<{
  modelValue: Estudio[],
}>();

const emit = defineEmits<{
  (e: 'update:modelValue', value: Estudio[]): void
}>();

const addItem = () => {
  const newItems = [...props.modelValue, initialEstudio];
  emit('update:modelValue', newItems);
}

const updateItem = (index: number, value: Estudio) => {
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
      <InputText type="text" value="Semestre" disabled class="w-32 min-w-32 max-w-32" />
      <InputText type="text" value="Codigo" disabled class="w-32 min-w-32 max-w-32" />
      <InputText type="text" value="Asignatura" disabled class="w-32 min-w-32 max-w-32" />
      <InputText type="text" value="Fecha Inicio" disabled class="w-32 min-w-32 max-w-32" />
      <InputText type="text" value="Fecha Fin" disabled class="w-32 min-w-32 max-w-32" />
      <InputText type="text" value="Docente" disabled class="w-32 min-w-32 max-w-32" />
    </div>
    <div v-for="(item, index) in modelValue" :key="index">
      <div class="flex flex-row items-center gap-2 mt-2">
        <EstudioInput
          class="grow"
          type="text"
          :modelValue="item"
          @update:modelValue="(value) => updateItem(index, value as Estudio)"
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
