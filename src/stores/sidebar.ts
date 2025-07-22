import { defineStore } from "pinia";

export const useSidebarStore = defineStore('sidebar', {
  state: () => ({
    staticMode: true,
    staticMenuDesktopInactive: false,
    staticMenuMobileActive: false,
  }),
  getters: {
    isSidebarActive(state) {
      return state.staticMenuMobileActive;
    }
  },
  actions: {
    toggleSidebar() {
      console.log('toggle');
      if (window.innerWidth > 991) {
          this.staticMenuDesktopInactive = !this.staticMenuDesktopInactive;
      } else {
          this.staticMenuMobileActive = !this.staticMenuMobileActive;
      }
    },
  }
});
