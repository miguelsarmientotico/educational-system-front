import { useCookies } from '@vueuse/integrations/useCookies.mjs';
import { defineStore } from 'pinia'

export const useAuthService = defineStore('auth-service', () => {
  function login() {
    const baseUrl = "http://localhost:8000/auth/google";
    window.location.href = baseUrl;
  }

  function logout() {
    const cookies = useCookies(['token']);
    cookies.remove('token');
  }
  return { login, logout };
})
