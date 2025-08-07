import { useCookies } from '@vueuse/integrations/useCookies.mjs';
import { defineStore } from 'pinia'
import { computed, nextTick, ref } from 'vue';
import { useRouter } from 'vue-router';
import { posgradoFetch } from '../utils/posgradoFetch';
import { useAccountStore } from './account';

export const useSessionStore = defineStore(
  'session',
  () => {
    const accountStore = useAccountStore();
    const cookies = useCookies(['token']);
    const router = useRouter();
    const token = computed({
      get: () => cookies.get('token'),
      set: (value) => cookies.set('token', value, { path: '/', expires: getHourExpiration(5) })
    });
    async function authCallback(newToken: string) {
      token.value = newToken;
      await nextTick();
      await posgradoFetch('/profile', {
        method: 'GET',
        onResponse: async ({ request, options, response }) => {
          accountStore.profile = response._data;
          await nextTick();
        },
      });
      switch(accountStore.profile.role) {
        case 'Superadmin': {
          router.push({path: '/su'});
          break;
        }
        case 'EscuelaAdmin': {
          router.push({path: '/es'});
          break;
        }
        case 'EscuelaUser': {
          router.push({path: '/es'});
          break;
        }
        case 'UnidadAdmin': {
          router.push({path: '/un'});
          break;
        }
        case 'UnidadUser': {
          router.push({path: '/un'});
          break;
        }
        case 'Docente': {
          router.push({path: '/do'});
          break;
        }
        case 'Alumno': {
          router.push({path: '/al'});
          break;
        }
        default: {
          console.log('cerrar sesion');
          break;
        }
      }
      //router.push({path: '/'});
    }
    return {token, authCallback};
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
