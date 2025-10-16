<script setup lang="ts">
import AmbienteDestinadoInput from './AmbienteDestinadoInput.vue';

interface AmbienteDestinado {
  ambiente: string;
  facultad: string;
  pabellon: string;
  codigo: string;
  aforo: number;
}

const initialAmbienteDestinado = {
  ambiente: '',
  facultad: '',
  pabellon: '',
  codigo: '',
  aforo: 0,
}

const props = defineProps<{
  modelValue: AmbienteDestinado[],
}>();

const emit = defineEmits<{
  (e: 'update:modelValue', value: AmbienteDestinado[]): void
}>();

const addItem = () => {
  const newItems = [...props.modelValue, initialAmbienteDestinado];
  emit('update:modelValue', newItems);
}

const updateItem = (index: number, value: AmbienteDestinado) => {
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
    <InputText type="text" value="Ambiente" disabled class="w-full min-w-56" />
    <InputText type="text" value="Facultad" disabled class="w-full min-w-56" />
    <InputText type="text" value="Pabellon" disabled class="w-full min-w-56" />
    <InputText type="text" value="Codigo" disabled class="w-24 min-w-24 max-w-24" />
    <InputText type="text" value="Aforo" disabled class="w-24 min-w-24 max-w-24" />
  </div>
  <div v-for="(item, index) in modelValue" :key="index">
    <div class="flex flex-row items-center gap-2 mt-2">
      <AmbienteDestinadoInput
        :modelValue="item"
        @update:modelValue="(value) => updateItem(index, value as AmbienteDestinado)"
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
