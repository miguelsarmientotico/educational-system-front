import { defineStore } from 'pinia'
import { reactive } from 'vue';
interface Profile{
  username: string,
}
interface Preferences{
  theme: 'light' | 'dark',
}
export const useAccountStore = defineStore('account', () => {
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
