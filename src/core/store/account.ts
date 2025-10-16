import { defineStore } from 'pinia'
import { nextTick, reactive } from 'vue';
import type { Role } from '../enums/role';
import { posgradoFetch } from '../utils/posgradoFetch';
interface Profile{
  name: string,
  email: string,
  avatar_url: string,
  role: Role | undefined,
  unit?: string,
}
interface Preferences{
  theme: 'light' | 'dark',
}
export const useAccountStore = defineStore(
  'account',
  () => {
    const profile = reactive<Profile>({
      name: 'Example',
      email: 'example@example.com',
      avatar_url: 'test',
      role: undefined,
    });
    const preferences = reactive<Preferences>({
      theme: 'light',
    });
    async function getProfile() {
      await posgradoFetch('/profile', {
        method: 'GET',
        onResponse: async ({ response }) => {
          setProfile(response._data);
          await nextTick();
        },
      });
    }
    async function setProfile(newProfile: Partial<Profile>) {
      Object.assign(profile, {...profile, ...newProfile});
    }
    async function setPreferences(newPreferences: Partial<Profile>) {
      Object.assign(preferences, {...preferences, ...newPreferences});
    }
    async function reset() {
      Object.assign(profile, {
        name: 'Example',
        email: 'example@example.com',
        avatar_url: 'test',
        role: undefined,
      });
    }
    return {
      profile,
      preferences,
      getProfile,
      setProfile,
      setPreferences,
      reset,
    };
  },
  {
    persist: [
      {
        pick: ['profile'],
        storage: localStorage
      }
    ],
  },
)
