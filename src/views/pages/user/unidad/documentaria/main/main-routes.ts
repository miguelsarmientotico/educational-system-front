import type { RouteRecordRaw } from "vue-router"

const MainRoutes:Array<RouteRecordRaw> = [
  {
    path: '',
    name: 'escuela',
    component: () => import ('@/components/templates/EscuelaTemplate.vue'),
    children: MainRoutes
  }
]

export default EscuelaRoutes;
