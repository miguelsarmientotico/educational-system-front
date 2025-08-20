<script setup lang="ts">
import { useDark, useToggle } from '@vueuse/core';
import AppLogo from '../atoms/AppLogo.vue';
import UserActions from './UserActions.vue';
import { useSidebarStore } from '@/core/store/sidebar';

const isDark = useDark({
  selector: 'html',
  attribute: 'class',
  valueDark: 'app-dark',
  valueLight: '',
})
const toggleDark = useToggle(isDark);

const sidebarStore = useSidebarStore();

</script>

<template>
  <header>
    <div class="layout-topbar">
      <div class="layout-topbar-logo-container">
        <button class="layout-menu-button layout-topbar-action" @click="sidebarStore.toggleSidebar">
          <i class="pi pi-bars"></i>
        </button>
        <router-link to="/" class="layout-topbar-logo">
          <AppLogo />
          <span>PORTAL POSGRADO</span>
        </router-link>
      </div>

      <div class="layout-topbar-actions">
        <div class="layout-config-menu">
            <button type="button" class="layout-topbar-action" @click="toggleDark()">
              <i :class="['pi', { 'pi-moon': isDark, 'pi-sun': !isDark }]"></i>
            </button>
          <div class="relative">
            <button
              v-styleclass="{ selector: '@next', enterFromClass: 'hidden', enterActiveClass: 'animate-scalein', leaveToClass: 'hidden', leaveActiveClass: 'animate-fadeout', hideOnOutsideClick: true }"
              type="button"
              class="layout-topbar-action layout-topbar-action-highlight"
            >
              <i class="pi pi-user"></i>
            </button>
            <UserActions />
          </div>
        </div>
      </div>
    </div>
  </header>
</template>
