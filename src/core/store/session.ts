import { useCookies } from '@vueuse/integrations/useCookies.mjs';
import { defineStore } from 'pinia'
import { ref } from 'vue';
import { useRouter } from 'vue-router';

export const useSessionStore = defineStore(
  'session',
  () => {
    const cookies = useCookies(['token']);
    const router = useRouter();
    const token = ref<string>(cookies.get('token'));
    function authCallback(newToken: string) {
      const hourExpiration: Date = getHourExpiration(5);
      cookies.set('token', newToken, { path: '/', expires: hourExpiration});
      router.push({path: '/'});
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
