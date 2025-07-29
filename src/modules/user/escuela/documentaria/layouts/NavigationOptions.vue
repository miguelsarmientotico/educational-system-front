<script setup lang="ts">
import { ref } from 'vue';

import AppMenuItem from '@/core/components/organisms/sidebar/AppMenuItem.vue';

const model = ref([
    {
        label: 'Inicio',
        items: [{ label: 'Dashboard', icon: 'pi pi-fw pi-home', to: '/' }]
    },
    {
        label: 'Usuarios',
        items: [
            { label: 'Usuarios', icon: 'pi pi-fw pi-users', to: '/uikit/formlayout' }
        ]
    },
    {
        label: 'Gestion',
        items: [
            { label: 'Unidades', icon: 'pi pi-fw pi-building', to: '/uikit/formlayout' },
            { label: 'Procesos', icon: 'pi pi-fw pi-calendar', to: '/uikit/input' }
        ]
    },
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
