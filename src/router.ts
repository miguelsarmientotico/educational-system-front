import { createRouter, createWebHistory } from 'vue-router'
import componentsRoutes from '@/core/components/components-routes';
import ModulesRoutes from './modules/modules-routes';

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    ...componentsRoutes,
    ...ModulesRoutes,
  ],
})

export default router
