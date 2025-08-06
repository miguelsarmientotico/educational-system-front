import { defineStore } from "pinia";

export const useSidebarStore = defineStore('sidebar', {
  state: () => ({
    staticMode: true,
    staticMenuDesktopInactive: false,
    staticMenuMobileActive: false,
    activeMenuItem: null,
  }),
  getters: {
    isSidebarActive(state) {
      return state.staticMenuMobileActive;
    }
  },
  actions: {
    setActiveMenuItem(item) {
      this.activeMenuItem = item.value || item
    },
    toggleSidebar() {
      if (window.innerWidth > 991) {
          this.staticMenuDesktopInactive = !this.staticMenuDesktopInactive;
      } else {
          this.staticMenuMobileActive = !this.staticMenuMobileActive;
      }
    },
  }
});
