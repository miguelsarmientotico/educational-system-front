import { useCookies } from '@vueuse/integrations/useCookies.mjs';
import { defineStore } from 'pinia'
import { computed, nextTick } from 'vue';
import { useRouter } from 'vue-router';
import { useAccountStore } from './account';
import { Role } from '../enums/role';

export const useSessionStore = defineStore(
  'session',
  () => {
    // Stores
    const accountStore = useAccountStore();
    const router = useRouter();
    // State
    const cookies = useCookies();
    // Getters
    const token = computed({
      get: () => cookies.get('token'),
      set: (value) => cookies.set('token', value, { path: '/', expires: getHourExpiration(5) })
    });
    // Actions
    function removeToken(){
      cookies.remove('token', {
        path: '/',
      });
      accountStore.reset();
    }
    async function authCallback(newToken: string) {
      token.value = newToken;
      await nextTick();
      await accountStore.getProfile();
      switch(accountStore.profile.role) {
        case Role.Superadmin: {
          router.push({path: '/su'});
          break;
        }
        case Role.EscuelaAdmin: {
          router.push({path: '/es'});
          break;
        }
        case Role.EscuelaUser: {
          router.push({path: '/es'});
          break;
        }
        case Role.UnidadAdmin: {
          router.push({path: '/un'});
          break;
        }
        case Role.UnidadUser: {
          router.push({path: '/un'});
          break;
        }
        case Role.Docente: {
          router.push({path: '/do'});
          break;
        }
        case Role.Alumno: {
          router.push({path: '/al'});
          break;
        }
        case Role.Invitado: {
          router.push({path: '/in'});
          break;
        }
        default: {
          console.log('cerrar sesion');
          break;
        }
      }
    }
    return {token, removeToken, authCallback};
  },
)

function getHourExpiration(hour: number): Date {
  const now = new Date();
  let expirationTime: Date;
  if (now.getHours() < hour) {
    expirationTime = new Date(
      now.getFullYear(),
      now.getMonth(),
      now.getDate(),
      5,
      0,
      0
    );
  } else {
    expirationTime = new Date(
      now.getFullYear(),
      now.getMonth(),
      now.getDate() + 1,
      5,
      0,
      0
    );
  }
  return expirationTime;
}
