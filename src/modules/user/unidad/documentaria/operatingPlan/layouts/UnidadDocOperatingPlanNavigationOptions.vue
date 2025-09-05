<script setup lang="ts">
import { ref } from 'vue';
import { useRoute } from 'vue-router';
import AppMenuItem from '@/core/components/organisms/sidebar/AppMenuItem.vue';

const append = (path: string, pathToAppend: string) => {
  return path + (path.endsWith('/') ? '' : '/') + pathToAppend;
};

const route = useRoute();
//const parentRoute = route.matched[route.matched.length-2].path;
const parentRoute = route.fullPath.split('/').slice(0, -1).join('/');
const model = ref([
  {
    label: 'Opciones',
    items: [
      { label: 'Cursos', icon: 'pi pi-fw pi-building', to: append(parentRoute,
        'courses'), class: 'rotated-icon' },
      { label: 'Plan de Funcionamiento', icon: 'pi pi-fw pi-building', to: append(parentRoute,
        'plan-funcionamiento'), class: 'rotated-icon' },
      { label: 'Proceso de Admision', icon: 'pi pi-fw pi-building', to: append(parentRoute,
        'proceso-admision'), class: 'rotated-icon' },
    ]
  },
  {separator: true},
]);
</script>
<template>
  <div class="user-navigation-options card">
    <ul class="layout-menu">
        <template v-for="(item, i) in model" :key="item">
            <app-menu-item v-if="!item.separator" :item="item" :index="i"></app-menu-item>
            <li v-if="item.separator" class="menu-separator"></li>
        </template>
    </ul>
  </div>
</template>
<style lang="css" scoped>
.user-navigation-options{
  max-width: 20rem;
}
</style>
