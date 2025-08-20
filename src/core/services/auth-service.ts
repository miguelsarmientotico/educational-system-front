import { defineStore } from 'pinia'
import { useSessionStore } from '../store/session';
import { posgradoFetch } from '../utils/posgradoFetch';
import { useRouter } from 'vue-router';

export const useAuthService = defineStore('auth-service', () => {
  // Stores
  const sessionStore = useSessionStore();
  const router = useRouter();
  // Actions
  function login() {
    const baseUrl = "http://localhost:8000/auth/google";
    window.location.href = baseUrl;
  }
  function loginTest(email: string) {
    const baseUrl = `http://localhost:8000/auth/test/${email}`;
    window.location.href = baseUrl;
  }
  async function logout() {
    await posgradoFetch(`/logout`,
      {
        method: 'POST',
        async onRequestError(){},
        onResponseError: async () => {
          //await sessionStore.removeToken();
          //router.push('/login');
        },
        onResponse: () => {
          sessionStore.removeToken();
          router.push('/login');
        },
      },
    );
  }
  return { login, logout, loginTest};
})
