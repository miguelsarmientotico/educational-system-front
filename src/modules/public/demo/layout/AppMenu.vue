<script setup>
import { getCurrentInstance, ref } from 'vue';

import AppMenuItem from './AppMenuItem.vue';
import { useRoute } from 'vue-router';

const instance = getCurrentInstance();
const append = instance.appContext.config.globalProperties.append;
const route = useRoute();
console.log('route matched', route.matched[route.matched.length-2].path);
const parentRoute = route.matched[route.matched.length-2].path;

const model = ref([
  {
    label: 'Home',
    items: [{ label: 'Dashboard', icon: 'pi pi-fw pi-home', to: append(route.matched[route.matched.length-2].path, '') }]
  },
  {
    label: 'UI Components',
    items: [
      { label: 'Form Layout', icon: 'pi pi-fw pi-id-card', to:
        append(route.matched[route.matched.length-2].path, 'uikit/formlayout') },
      { label: 'Input', icon: 'pi pi-fw pi-check-square', to:
        append(route.matched[route.matched.length-2].path, 'uikit/input')},
      { label: 'Button', icon: 'pi pi-fw pi-mobile', to: append(parentRoute, 'uikit/button'), class: 'rotated-icon' },
      { label: 'Table', icon: 'pi pi-fw pi-table', to: append(parentRoute, 'uikit/table' ) },
      { label: 'List', icon: 'pi pi-fw pi-list', to: append(parentRoute, 'uikit/list') },
      { label: 'Tree', icon: 'pi pi-fw pi-share-alt', to: append(parentRoute, 'uikit/tree') },
      { label: 'Panel', icon: 'pi pi-fw pi-tablet', to: append(parentRoute, 'uikit/panel') },
      { label: 'Overlay', icon: 'pi pi-fw pi-clone', to: append(parentRoute, 'uikit/overlay') },
      { label: 'Media', icon: 'pi pi-fw pi-image', to: append(parentRoute, 'uikit/media') },
      { label: 'Menu', icon: 'pi pi-fw pi-bars', to: append(parentRoute, 'uikit/menu') },
      { label: 'Message', icon: 'pi pi-fw pi-comment', to: append(parentRoute,
        'uikit/message') },
      { label: 'File', icon: 'pi pi-fw pi-file', to: append(parentRoute, 'uikit/file') },
      { label: 'Chart', icon: 'pi pi-fw pi-chart-bar', to: append(parentRoute,
        'uikit/charts') },
      { label: 'Timeline', icon: 'pi pi-fw pi-calendar', to: append(parentRoute,
        'uikit/timeline') },
      { label: 'Misc', icon: 'pi pi-fw pi-circle', to: append(parentRoute, 'uikit/misc') }
    ]
  },
  {
    label: 'Pages',
    icon: 'pi pi-fw pi-briefcase',
    to: '/example/pages',
    items: [
      {
        label: 'Landing',
        icon: 'pi pi-fw pi-globe',
        to: '/example/landing'
      },
      {
        label: 'Auth',
        icon: 'pi pi-fw pi-user',
        items: [
          {
            label: 'Login',
            icon: 'pi pi-fw pi-sign-in',
            to: '/example/auth/login'
          },
          {
            label: 'Error',
            icon: 'pi pi-fw pi-times-circle',
            to: '/example/auth/error'
          },
          {
            label: 'Access Denied',
            icon: 'pi pi-fw pi-lock',
            to: '/example/auth/access'
          }
        ]
      },
      {
        label: 'Crud',
        icon: 'pi pi-fw pi-pencil',
        to: '/example/pages/crud'
      },
      {
        label: 'Not Found',
        icon: 'pi pi-fw pi-exclamation-circle',
        to: '/example/pages/notfound'
      },
      {
        label: 'Empty',
        icon: 'pi pi-fw pi-circle-off',
        to: '/example/pages/empty'
      }
    ]
  },
  {
    label: 'Hierarchy',
    items: [
      {
        label: 'Submenu 1',
        icon: 'pi pi-fw pi-bookmark',
        items: [
          {
            label: 'Submenu 1.1',
            icon: 'pi pi-fw pi-bookmark',
            items: [
              { label: 'Submenu 1.1.1', icon: 'pi pi-fw pi-bookmark' },
              { label: 'Submenu 1.1.2', icon: 'pi pi-fw pi-bookmark' },
              { label: 'Submenu 1.1.3', icon: 'pi pi-fw pi-bookmark' }
            ]
          },
          {
            label: 'Submenu 1.2',
            icon: 'pi pi-fw pi-bookmark',
            items: [{ label: 'Submenu 1.2.1', icon: 'pi pi-fw pi-bookmark' }]
          }
        ]
      },
      {
        label: 'Submenu 2',
        icon: 'pi pi-fw pi-bookmark',
        items: [
          {
            label: 'Submenu 2.1',
            icon: 'pi pi-fw pi-bookmark',
            items: [
              { label: 'Submenu 2.1.1', icon: 'pi pi-fw pi-bookmark' },
              { label: 'Submenu 2.1.2', icon: 'pi pi-fw pi-bookmark' }
            ]
          },
          {
            label: 'Submenu 2.2',
            icon: 'pi pi-fw pi-bookmark',
            items: [{ label: 'Submenu 2.2.1', icon: 'pi pi-fw pi-bookmark' }]
          }
        ]
      }
    ]
  },
  {
    label: 'Get Started',
    items: [
      {
        label: 'Documentation',
        icon: 'pi pi-fw pi-book',
        to: '/example/documentation'
      },
      {
        label: 'View Source',
        icon: 'pi pi-fw pi-github',
        url: 'https://github.com/primefaces/sakai-vue',
        target: '_blank'
      }
    ]
  }
]);
</script>

<template>
  <ul class="layout-menu">
    <template v-for="(item, i) in model" :key="item">
      <app-menu-item v-if="!item.separator" :item="item" :index="i"></app-menu-item>
      <li v-if="item.separator" class="menu-separator"></li>
    </template>
  </ul>
</template>

<style lang="scss" scoped>
</style>
