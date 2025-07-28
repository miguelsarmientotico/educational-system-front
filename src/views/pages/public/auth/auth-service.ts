import { defineStore } from 'pinia'

export const useAuthService = defineStore('auth-service', {
  actions: {
    login() {
      const baseUrl = "http://localhost:8000/auth/google";
      window.location.href = baseUrl;
    },
  },
})
