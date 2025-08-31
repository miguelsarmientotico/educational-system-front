<script setup lang="ts">
import { ref } from 'vue';
import { useRoute } from 'vue-router';
import AppMenuItem from '@/core/components/organisms/sidebar/AppMenuItem.vue';

const append = (path: string, pathToAppend: string) => {
  return path + (path.endsWith('/') ? '' : '/') + pathToAppend;
};

const route = useRoute();
const parentRoute = route.matched[route.matched.length-2].path;
const model = ref([
  {
    label: 'Opciones',
    items: [
      { label: 'Programas', icon: 'pi pi-fw pi-building', to: append(parentRoute, 'programs'), class: 'rotated-icon' },
      { label: 'Procesos', icon: 'pi pi-fw pi-th-large', to: append(parentRoute, 'processes'), class: 'rotated-icon' },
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
