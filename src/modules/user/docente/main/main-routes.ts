import type { RouteRecordRaw } from "vue-router"

const MainRoutes:Array<RouteRecordRaw> = [
  {
    path: '',
    name: 'DocenteMain',
    component: () => import ('./layouts/DocenteMainTemplate.vue'),
    meta: {
      routeParentHistory: [
        {
          name: 'Inicio',
          url: 'units',
        }
      ]
    },
    children: [
      {
        path: '',
        name: 'DocenteMainRedirect',
        redirect: { name: 'DocenteMainUnits' },
      },
      {
        path: 'units',
        name: 'DocenteMainUnits',
        component: () => import ('./MainUnits.vue'),
      },
    ]
  }
]

export default MainRoutes;
