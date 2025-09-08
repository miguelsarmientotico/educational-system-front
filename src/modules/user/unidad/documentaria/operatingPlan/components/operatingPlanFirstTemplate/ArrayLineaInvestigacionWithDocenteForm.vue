<script setup lang="ts">
import LineaInvestigacionWithDocenteInput from './LineaInvestigacionWithDocenteInput.vue';

interface LineaInvestigacionWithDocente {
  docente_nombre: string;
  perfil_docente: string;
  linea_investigacion: string;
}

const initialLineaInvestigacionWithDocente = {
  docente_nombre: '',
  perfil_docente: '',
  linea_investigacion: '',
}

const props = defineProps<{
  modelValue: LineaInvestigacionWithDocente[],
}>();

const emit = defineEmits<{
  (e: 'update:modelValue', value: LineaInvestigacionWithDocente[]): void
}>();

const addItem = () => {
  const newItems = [...props.modelValue, initialLineaInvestigacionWithDocente];
  emit('update:modelValue', newItems);
}

const updateItem = (index: number, value: LineaInvestigacionWithDocente) => {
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
    <InputText type="text" value="Docente" disabled />
    <InputText type="text" value="Perfil Docente" disabled />
    <InputText type="text" value="Linea Investigacion" disabled class="grow" />
  </div>
  <div v-for="(item, index) in modelValue" :key="index">
    <div class="flex flex-row items-center gap-2 mt-2">
      <LineaInvestigacionWithDocenteInput
        class="grow"
        type="text"
        :modelValue="item"
        @update:modelValue="(value) => updateItem(index, value as LineaInvestigacionWithDocente)"
      />
      <Button
        icon="pi pi-times"
        class="flex-none p-button-danger p-button-text"
        @click="removeItem(index)"
      />
    </div>
  </div>
</template>
