<script setup lang="ts">
import { onMounted, ref } from 'vue';
import ArrayDIngreso from './ArrayDIngreso.vue';
import { computed } from '@vue/reactivity';
import * as _ from 'lodash';

interface DIngreso {
  anio: string;
  semestre: string;
  monto: number;
}

interface DistribucionIngreso {
  concepto: string;
  porcentaje: number;
  cantidad: number;
  ingresos: DIngreso[];
}

const initialDistribucionIngreso = {
  concepto: '',
  porcentaje: 0,
  cantidad: 0,
  ingresos: [],
}

const initialDIngreso = {
  anio: '',
  semestre: '',
  monto: 0,
}

const props = defineProps<{
  modelValue: DistribucionIngreso[]
}>();

const emit = defineEmits<{
  (e: 'update:modelValue', value: DistribucionIngreso[]): void
}>();

const addItem = () => {
  const ingresos: DIngreso[] = _.times(semestres.value, () => ({ ...initialDIngreso }));
  const newItems = [...props.modelValue, {
    ...initialDistribucionIngreso,
    ingresos: ingresos
  }];
  emit('update:modelValue', newItems);
}

const updateItem = (index: number, value: DistribucionIngreso) => {
  const newItems = [...props.modelValue];
  newItems[index] = value;
  emit('update:modelValue', newItems);
}

const removeItem = (index: number) => {
  const newItems = props.modelValue.filter((_, i) => i !== index);
  emit('update:modelValue', newItems);
}

const semestres = ref(0);

onMounted(() => {
  if(props.modelValue.length === 0 ){
    semestres.value = 4;
  }
  else if (props.modelValue[0].ingresos.length === 4 || props.modelValue[0].ingresos.length === 6){
    semestres.value = props.modelValue[0].ingresos.length;
  }
  else {
    semestres.value = 4;
  }
})

const isValidate = computed(() => {
  return semestres.value === 4 || semestres.value === 6;
});

const options = ref([
  { label: "4 Semestres", value: 4},
  { label: "6 Semestres", value: 6},
]);


</script>
<template>
  <div class="flex flex-row justify-start items-center gap-4 mt-2">
    <SelectButton v-model="semestres" :options="options" option-label="label" option-value="value" :allowEmpty="false" />
  </div>
  <div v-if="isValidate">
    <div class="flex flex-row justify-start items-center gap-4 mt-2">
      <Button label="Agregar" icon="pi pi-plus" iconPos="right" @click="addItem"/>
    </div>

  <div class="flex flex-col overflow-x-auto">
    <div v-for="(item, index) in modelValue" :key="index" class="mt-4">
      <div class="container-table" :class="semestres === 4 ?`four-column`: `six-column`">
        <InputText type="text" value="Concepto" disabled />
        <InputText type="text" value="Porcentaje" disabled />
        <InputText type="text" value="Cantidad" disabled />
        <InputText type="text" v-model="item.concepto" />
        <InputNumber fluid :minFractionDigits="2" :maxFractionDigits="2" v-model="item.porcentaje" />
        <InputNumber fluid :minFractionDigits="2" :maxFractionDigits="2" v-model="item.cantidad" />
        <InputText type="text" value="Anio" disabled />
        <InputText type="text" value="Semestre" disabled />
        <InputText type="text" value="Monto" disabled />
        <ArrayDIngreso
          :semestres="semestres"
          v-model="item.ingresos"
        />
        <Button
          icon="pi pi-times"
          class="container-table__button-remove"
          severity="danger"
          @click="removeItem(index)"
        />
      </div>
    </div>
  </div>
  </div>
</template>
<style lang="css" scoped>
.container-table {
  display: grid;
  grid-template-rows: 1fr 1fr 1fr;
  grid-auto-flow: column;
}

.container-table.four-column {
  grid-template-columns: 124px minmax(120px, 1fr) 82px repeat(4, minmax(64px, 1fr)) auto;
}

.container-table.six-column {
  grid-template-columns: 124px minmax(120px, 1fr) 82px repeat(6, minmax(64px, 1fr)) auto;
}

.container-table__button-remove {
  grid-row-start: 1;
  grid-row-end: span 3;
}

</style>
