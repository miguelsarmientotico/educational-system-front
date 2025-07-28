import { createRouter, createWebHistory } from 'vue-router'
import componentsRoutes from '@/components/components-routes';
import PagesRoutes from '@/views/pages/pages-routes';

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    ...componentsRoutes,
    ...PagesRoutes,
  ],
})

export default router
