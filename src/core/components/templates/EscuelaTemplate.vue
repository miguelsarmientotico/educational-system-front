<script setup lang="ts">
import { computed, ref, watch } from 'vue';
import EscuelaSidebar from '../organisms/sidebar/EscuelaSidebar.vue';
import UserHeader from '../organisms/UserHeader.vue';
import AppFooter from '@/core/components/organisms/AppFooter.vue';
import { useSidebarStore } from '@/core/store/sidebar';
import { storeToRefs } from 'pinia';

const sidebarStore = useSidebarStore();
const { staticMode, staticMenuDesktopInactive, staticMenuMobileActive, isSidebarActive } = storeToRefs(sidebarStore);
const outsideClickListener = ref(null);
watch(isSidebarActive, (newVal) => {
  if (newVal) {
    bindOutsideClickListener();
  } else {
    unbindOutsideClickListener();
  }
});
const containerClass = computed(() => {
  return {
    'layout-static': staticMode.value,
    'layout-static-inactive': staticMenuDesktopInactive.value && staticMode.value,
    'layout-mobile-active': staticMenuMobileActive.value
  };
});
function bindOutsideClickListener() {
  if (!outsideClickListener.value) {
    outsideClickListener.value = (event) => {
      if (isOutsideClicked(event)) {
        staticMenuMobileActive.value = false;
      }
    };
    document.addEventListener('click', outsideClickListener.value);
  }
}
function unbindOutsideClickListener() {
  if (outsideClickListener.value) {
    document.removeEventListener('click', outsideClickListener);
    outsideClickListener.value = null;
  }
}
function isOutsideClicked(event) {
  const sidebarEl = document.querySelector('.user-sidebar');
  const topbarEl = document.querySelector('.layout-menu-button');
  return !(
    sidebarEl.isSameNode(event.target) ||
      sidebarEl.contains(event.target) ||
      topbarEl.isSameNode(event.target) ||
      topbarEl.contains(event.target)
  );
}
</script>
<template>
  <div class="layout-wrapper" :class="containerClass">
    <UserHeader></UserHeader>
    <EscuelaSidebar>
      <slot></slot>
    </EscuelaSidebar>
    <div class="layout-main-container">
      <div class="layout-main">
        <router-view></router-view>
      </div>
      <AppFooter />
    </div>
    <div class="layout-mask animate-fadein"></div>
  </div>
  <Toast />
</template>
