<script setup lang="ts">
import { reactive } from 'vue';

const items = reactive([
  { year: 2022, percentage: '10%', semester: 'S1', value: 20 },
  { year: 2022, percentage: '10%', semester: 'S2', value: 20 },
  { year: 2023, percentage: '10%', semester: 'S1', value: 20 },
  { year: 2023, percentage: '10%', semester: 'S2', value: 20 },
]);

</script>
<template>
  <div class="container-table">
    <div class="container-table__item-a">item a</div>
    <div class="container-table__item-b">item b</div>
    <div class="container-table__item-c">item c</div>
    <div class="container-table__item-d">item d</div>
    <template v-for="(item, index) in items" :key="index">
      <p>{{item.year}}</p>
      <p>{{item.percentage}}%</p>
      <p>{{item.semester}}</p>
      <p>{{item.value}}</p>
    </template>
  </div>
</template>
<style lang="css" scoped>
.container-table {
  display: grid;
  grid-template-columns: 1fr 1fr 1fr 1fr 1fr 1fr 1fr 1fr;
  grid-template-rows: 1fr 1fr 1fr 1fr;
  grid-auto-flow: column;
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
