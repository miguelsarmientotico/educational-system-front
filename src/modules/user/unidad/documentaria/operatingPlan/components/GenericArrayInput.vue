<template>
  <div class="generic-array-input">
    <div v-for="(item, index) in internalValue" :key="index" class="array-item">
      <component
        :is="inputComponent"
        v-model="internalValue[index]"
        v-bind="inputProps"
        class="input-field"
      />
      <Button
        icon="pi pi-trash"
        class="p-button-danger p-button-text remove-btn"
        @click="removeItem(index)"
        v-tooltip="'Eliminar'"
      />
    </div>

    <Button
      icon="pi pi-plus"
      :label="addButtonLabel"
      @click="addItem"
      class="add-btn"
    />
  </div>
</template>

<script setup lang="ts">
import { ref, watch, computed } from 'vue';
import type { Component } from 'vue';

interface Props {
  modelValue: any[];
  inputComponent?: Component | string;
  inputProps?: Record<string, any>;
  addButtonLabel?: string;
  defaultValue?: any;
}

const props = withDefaults(defineProps<Props>(), {
  modelValue: () => [],
  inputComponent: 'InputText',
  inputProps: () => ({}),
  addButtonLabel: 'Agregar',
  defaultValue: ''
});

const emit = defineEmits(['update:modelValue']);

const internalValue = ref([...props.modelValue]);

// Sincronizar con el modelValue externo
watch(() => props.modelValue, (newValue) => {
  if (JSON.stringify(newValue) !== JSON.stringify(internalValue.value)) {
    internalValue.value = [...newValue];
  }
});

// Emitir cambios cuando internalValue cambia
watch(internalValue, (newValue) => {
  emit('update:modelValue', [...newValue]);
}, { deep: true });

const addItem = () => {
  internalValue.value.push(
    typeof props.defaultValue === 'function'
      ? props.defaultValue()
      : props.defaultValue
  );
};

const removeItem = (index: number) => {
  internalValue.value.splice(index, 1);
};

// Exponer métodos para uso externo
defineExpose({
  addItem,
  removeItem,
  clear: () => {
    internalValue.value = [];
  }
});
</script>

<style scoped>
.generic-array-input {
  width: 100%;
}

.array-item {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  margin-bottom: 0.5rem;
}

.input-field {
  flex: 1;
}

.remove-btn {
  flex-shrink: 0;
}

.add-btn {
  margin-top: 0.5rem;
}
</style>
