<script setup lang="ts">
import { onMounted, ref } from 'vue';
import ArrayEgreso from './ArrayEgreso.vue';
import { computed } from '@vue/reactivity';
import * as _ from 'lodash';

interface Egreso {
  anio: string;
  semestre: string;
  monto: number;
}

interface FlujoEgreso {
  concepto: string;
  cantidad: number;
  monto_personal: number;
  egresos: Egreso[];
}

const initialFlujoEgreso = {
  concepto: '',
  cantidad: 0,
  monto_personal: 0,
  egresos: [],
}

const initialEgreso = {
  anio: '',
  semestre: '',
  monto: 0,
}

const props = defineProps<{
  modelValue: FlujoEgreso[]
}>();

const emit = defineEmits<{
  (e: 'update:modelValue', value: FlujoEgreso[]): void
}>();

const addItem = () => {
  const egresos: Egreso[] = _.times(semestres.value, () => ({ ...initialEgreso }));
  const newItems = [...props.modelValue, {
    ...initialFlujoEgreso,
    egresos: egresos
  }];
  emit('update:modelValue', newItems);
}

const updateItem = (index: number, value: FlujoEgreso) => {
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
  else if (props.modelValue[0].egresos.length === 4 || props.modelValue[0].egresos.length === 6){
    semestres.value = props.modelValue[0].egresos.length;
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
        <InputText type="text" value="Cantidad" disabled />
        <InputText type="text" value="Monto Personal" disabled />
        <InputText type="text" v-model="item.concepto" />
        <InputNumber fluid :minFractionDigits="2" :maxFractionDigits="2" v-model="item.cantidad" />
        <InputNumber fluid :minFractionDigits="2" :maxFractionDigits="2" v-model="item.monto_personal" />
        <InputText type="text" value="Anio" disabled />
        <InputText type="text" value="Semestre" disabled />
        <InputText type="text" value="Monto" disabled />
        <ArrayEgreso
          :semestres="semestres"
          v-model="item.egresos"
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
