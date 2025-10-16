import 'reflect-metadata'

import '@/assets/styles.scss'
import '@/assets/tailwind.css'

import { createApp } from 'vue'
import { createPinia } from 'pinia'
//import Aura from '@primeuix/themes/aura';
import PrimeVue from 'primevue/config'
import ConfirmationService from 'primevue/confirmationservice';
import ToastService from 'primevue/toastservice';
import piniaPluginPersistedState from 'pinia-plugin-persistedstate';

import App from './App.vue'
import router from './router'
import { PosgradoTheme } from './core/utils/posgradoTheme'

const app = createApp(App)

const pinia = createPinia()
pinia.use(piniaPluginPersistedState);
app.use(pinia)
app.use(router)
app.use(PrimeVue, {
  theme: {
    preset: PosgradoTheme,
    options: {
      darkModeSelector: '.app-dark'
    }
  }
});

app.use(ToastService);
app.use(ConfirmationService);

app.config.globalProperties.append = (path: string, pathToAppend: string) => {
  return path + (path.endsWith('/') ? '' : '/') + pathToAppend;
};

app.mount('#app')
