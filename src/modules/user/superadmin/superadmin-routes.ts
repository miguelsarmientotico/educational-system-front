import type { RouteRecordRaw } from "vue-router"
import MainRoutes from "./main/main-routes";

const SuperadminRoutes:Array<RouteRecordRaw> = [
  {
    path: '',
    name: 'SuperadminMain',
    component: () => import ('./layouts/SuperadminTemplate.vue'),
    meta: {
      routeParentHistory: [
        {
          name: 'Inicio',
          url: 'units',
        }
      ]
    },
    children: MainRoutes
  }
]

export default SuperadminRoutes;
