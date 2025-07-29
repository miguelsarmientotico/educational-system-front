<script setup lang="ts">
import { useLayout } from '@/layout/composables/layout';
import AppLogo from '../atoms/AppLogo.vue';
import UserActions from './UserActions.vue';
import { storeToRefs } from 'pinia';
import { useSidebarStore } from '@/core/store/sidebar';

const { toggleMenu, toggleDarkMode, isDarkTheme } = useLayout();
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
          <button type="button" class="layout-topbar-action" @click="toggleDarkMode">
            <i :class="['pi', { 'pi-moon': isDarkTheme, 'pi-sun': !isDarkTheme }]"></i>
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
