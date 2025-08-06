import { defineStore } from 'pinia'
import { reactive } from 'vue';
import { useSessionStore } from './session';
interface Profile{
  name: string,
  email: string,
  avatarUrl: string,
}
interface Preferences{
  theme: 'light' | 'dark',
}
export const useAccountStore = defineStore('account', () => {
  const sessionStore = useSessionStore();

  const profile = reactive<Profile>({
    username: 'M',
  });
  const preferences = reactive<Preferences>({
    theme: 'light',
  });
  function setProfile(newProfile: Partial<Profile>) {
    Object.assign(profile, {...profile, ...newProfile});
  }
  function setPreferences(newPreferences: Partial<Profile>) {
    Object.assign(preferences, {...preferences, ...newPreferences});
  }
  return {profile, preferences, setProfile, setPreferences};
})
