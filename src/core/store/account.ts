import { defineStore } from 'pinia'
import { reactive, ref } from 'vue';
import { useSessionStore } from './session';
interface Profile{
  name: string,
  email: string,
  avatarUrl: string,
  role?: string,
  unit?: string,
}
interface Preferences{
  theme: 'light' | 'dark',
}
export const useAccountStore = defineStore(
  'account',
  () => {
    const profile = ref<Profile>({
      name: 'Example',
      email: 'example@example.com',
      avatarUrl: 'test',
    });
    const preferences = reactive<Preferences>({
      theme: 'light',
    });
    async function setProfile(newProfile: Partial<Profile>) {
      Object.assign(profile, {...profile, ...newProfile});
    }
    async function setPreferences(newPreferences: Partial<Profile>) {
      Object.assign(preferences, {...preferences, ...newPreferences});
    }
    return {
      profile,
      preferences,
      setProfile,
      setPreferences,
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
