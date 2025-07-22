import type { RouteRecordRaw } from "vue-router"

const MainRoutes:Array<RouteRecordRaw> = [
  {
    path: '',
    name: 'EscuelaDocumentariaMainDashboard',
    component: () => import ('./Dashboard.vue'),
  }
]

export default MainRoutes;
