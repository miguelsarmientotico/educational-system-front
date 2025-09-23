<script setup lang="ts">
import PerfilDocenteInput from './PerfilDocenteInput.vue';

interface PerfilDocente {
  nombre: string;
  perfil: string;
  tipo: string;
}

const initialPerfilDocente = {
  nombre: '',
  perfil: '',
  tipo: '',
}

const props = defineProps<{
  modelValue: PerfilDocente[],
}>();

const emit = defineEmits<{
  (e: 'update:modelValue', value: PerfilDocente[]): void
}>();

const addItem = () => {
  const newItems = [...props.modelValue, initialPerfilDocente];
  emit('update:modelValue', newItems);
}

const updateItem = (index: number, value: PerfilDocente) => {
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
    <InputText type="text" value="Nombre" disabled />
    <InputText type="text" value="Perfil" disabled />
    <InputText type="text" value="Tipo" disabled />
  </div>
  <div v-for="(item, index) in modelValue" :key="index">
    <div class="flex flex-row items-center gap-2 mt-2">
      <PerfilDocenteInput
        class="grow"
        type="text"
        :modelValue="item"
        @update:modelValue="(value) => updateItem(index, value as PerfilDocente)"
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
