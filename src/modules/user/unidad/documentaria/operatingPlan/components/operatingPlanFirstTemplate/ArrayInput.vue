<script setup lang="ts">
const props = defineProps<{
  label?: string,
  modelValue: string[],
}>();

const emit = defineEmits<{
  (e: 'update:modelValue', value: string[]): void
}>();

const addItem = () => {
  const newItems = [...props.modelValue, ''];
  emit('update:modelValue', newItems);
}

const updateItem = (index: number, value: string) => {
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
    <div v-if="label" class="font-semibold text-lg">{{ label }}</div>
    <Button label="Agregar" icon="pi pi-plus" iconPos="right" @click="addItem"/>
  </div>
  <div v-for="(item, index) in modelValue" :key="index">
    <div class="flex flex-row items-center gap-2 mt-2">
      <InputText
        class="grow"
        type="text"
        :modelValue="item"
        @update:modelValue="(value) => updateItem(index, value as string)"
      />
      <Button
        icon="pi pi-times"
        class="flex-none p-button-danger p-button-text"
        @click="removeItem(index)"
      />
    </div>
  </div>
</template>
