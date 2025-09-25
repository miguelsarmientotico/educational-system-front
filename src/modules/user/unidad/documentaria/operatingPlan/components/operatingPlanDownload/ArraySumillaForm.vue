<script setup lang="ts">
import SumillaInput from './SumillaInput.vue';

interface Sumilla {
  asignatura: string;
  sumilla: string;
}

const initialSumilla = {
  asignatura: '',
  sumilla: '',
}

const props = defineProps<{
  modelValue: Sumilla[],
}>();

const emit = defineEmits<{
  (e: 'update:modelValue', value: Sumilla[]): void
}>();

const addItem = () => {
  const newItems = [...props.modelValue, initialSumilla];
  emit('update:modelValue', newItems);
}

const updateItem = (index: number, value: Sumilla) => {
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
  <div v-for="(item, index) in modelValue" :key="index">
    <div class="flex flex-row items-center gap-2 mt-2 p-2 border-1 border-dotted rounded-2xl">
      <SumillaInput
        :modelValue="item"
      />
    </div>
  </div>
</template>
