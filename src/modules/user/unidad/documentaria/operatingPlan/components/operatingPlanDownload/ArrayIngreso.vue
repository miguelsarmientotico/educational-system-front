<script setup lang="ts">
import { onMounted, ref, watch } from 'vue';


interface Ingreso {
  anio: string;
  semestre: string;
  monto: number;
}

const initialIngreso = {
  anio: '',
  semestre: '',
  monto: 0,
}

const props = defineProps<{
  semestres: number,
  modelValue: Ingreso[]
}>();

const emit = defineEmits<{
  (e: 'update:modelValue', value: Ingreso[]): void
}>();

watch(
  () => props.semestres,
  (newValue) => {
  if (newValue === 4) {
    const newItems = props.modelValue.slice(0, -2);
    emit('update:modelValue', newItems);
  } else if (newValue === 6) {
    const newItems = [
      ...props.modelValue,
        {...initialIngreso},
        {...initialIngreso},
    ];
    emit('update:modelValue', newItems);
  }
});

</script>
<template>
  <template v-for="(item, index) in modelValue" :key="index">
    <InputText type="text" v-model="item.anio" disabled />
    <InputText type="text" v-model="item.semestre" disabled />
    <InputNumber fluid :minFractionDigits="2" :maxFractionDigits="2" v-model="item.monto" disabled
    />
  </template>
</template>
