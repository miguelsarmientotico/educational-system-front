import { createRouter, createWebHistory } from 'vue-router'
import componentsRoutes from '@/core/components/components-routes';
import ModulesRoutes from './modules/modules-routes';
import { globalAuthGuard } from './core/guards/auth';

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    ...componentsRoutes,
    ...ModulesRoutes,
  ],
})

router.beforeEach(globalAuthGuard);

export default router
