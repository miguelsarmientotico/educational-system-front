<script setup lang="ts">
import { onMounted, ref, watch } from 'vue';
import EstudianteSemestreInput from './EstudianteSemestreInput.vue';

interface EstudianteSemestre {
  anio: string;
  porcentaje: number;
  semestre: string;
  estudiantes: number;
}
const initialEstudianteSemestre = {
  anio: '',
  porcentaje: 10,
  semestre: '',
  estudiantes: 0,
}

const props = defineProps<{
  modelValue: EstudianteSemestre[],
}>();

const emit = defineEmits<{
  (e: 'update:modelValue', value: EstudianteSemestre[]): void
}>();

onMounted(() => {
  if(props.modelValue.length === 0) {
    const newItems = [
      initialEstudianteSemestre,
      initialEstudianteSemestre,
      initialEstudianteSemestre,
      initialEstudianteSemestre
    ];
    emit('update:modelValue', newItems);
    semestres.value = 4;
  }
  else if (props.modelValue.length === 4 || props.modelValue.length === 6){
    semestres.value = props.modelValue.length;
  }
  else {
    semestres.value = 4;
  }

});

const options = ref([
  { label: "4 Semestres", value: 4},
  { label: "6 Semestres", value: 6},
]);

const semestres = ref(0);

watch(semestres, (prevValue, newValue) => {
  if (newValue === 4) {
    const newItems = props.modelValue.slice(0, 4);
    emit('update:modelValue', newItems);
  } else if (newValue === 6) {
    const newItems = [
      ...props.modelValue.slice(0, 4),
      initialEstudianteSemestre,
      initialEstudianteSemestre,
    ];
    emit('update:modelValue', newItems);
  }
});

const updateItem = (index: number, value: EstudianteSemestre) => {
  const newItems = [...props.modelValue];
  newItems[index] = value;
  emit('update:modelValue', newItems);
}

</script>
<template>
  <div class="flex flex-row justify-start items-center gap-4 mt-2 mb-2">
    <SelectButton v-model="semestres" :options="options" option-label="label" option-value="value" :allowEmpty="false" />
  </div>
  <div class="flex flex-col overflow-x-auto">
    <div class="container-table" :class="semestres === 4 ?`four-column`: `six-column`">
      <InputText type="text" value="Anio" disabled />
      <InputText type="text" value="Porcentaje" disabled />
      <InputText type="text" value="Semestre (1 o 2)" disabled />
      <InputText type="text" value="Estudiantes" disabled />
      <template v-for="(item, index) in modelValue" :key="index">
        <EstudianteSemestreInput
          :modelValue="item"
          @update:modelValue="(value) => updateItem(index, value as EstudianteSemestre)"
        />
      </template>
    </div>
  </div>
</template>
<style lang="css" scoped>
.container-table {
  display: grid;
  grid-template-rows: 1fr 1fr 1fr 1fr;
  grid-auto-flow: column;
}

.container-table.four-column {
  grid-template-columns: 132px repeat(4, minmax(96px, 1fr));
}

.container-table.six-column {
  grid-template-columns: 132px repeat(6, minmax(96px, 1fr));
}

.container-table__item-a {
  grid-column-start: 1;
  grid-column-end: span 1;
  grid-row-start: 1;
  grid-row-end: span 3;
  background-color: blue;
}
.container-table__item-b {
  grid-column-start: 1;
  grid-column-end: span 1;
  grid-row-start: 4;
  grid-row-end: span 1;
  background-color: red;
}
.container-table__item-c {
  grid-column-start: 2;
  grid-column-end: span 1;
  grid-row-start: 1;
  grid-row-end: span 3;
  background-color: green;
}
.container-table__item-d {
  grid-column-start: 2;
  grid-column-end: span 1;
  grid-row-start: 4;
  grid-row-end: span 1;
  background-color: brown;
}

</style>
