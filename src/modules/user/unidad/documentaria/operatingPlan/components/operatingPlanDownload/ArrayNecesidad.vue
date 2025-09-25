<script setup lang="ts">
import { onMounted, ref, watch } from 'vue';

interface Necesidad {
  anio: string;
  semestre: string;
  cantidad: number;
}

const initialNecesidad = {
  anio: '',
  semestre: '',
  cantidad: 0,
}

const props = defineProps<{
  semestres: number,
  modelValue: Necesidad[]
}>();

const emit = defineEmits<{
  (e: 'update:modelValue', value: Necesidad[]): void
}>();

watch(
  () => props.semestres,
  (newValue) => {
  if (newValue === 4) {
    const newItems = props.modelValue.slice(0, 4);
    emit('update:modelValue', newItems);
  } else if (newValue === 6) {
    const newItems = [
      ...props.modelValue,
        { ...initialNecesidad },
        { ...initialNecesidad },
    ];
    emit('update:modelValue', newItems);
  }
});

</script>
<template>
  <template v-for="(item, index) in modelValue" :key="index">
    <InputText type="text" v-model="item.anio" disabled />
    <InputText type="text" v-model="item.semestre" disabled />
    <InputNumber fluid :minFractionDigits="2" :maxFractionDigits="2" v-model="item.cantidad"
      disabled />
  </template>
</template>
