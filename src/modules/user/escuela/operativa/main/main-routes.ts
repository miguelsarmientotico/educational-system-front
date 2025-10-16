import type { RouteRecordRaw } from "vue-router"

const MainRoutes:Array<RouteRecordRaw> = [
  {
    path: '',
    name: 'EscuelaOpMain',
    component: () => import ('./layouts/EscuelaOpMainTemplate.vue'),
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
        redirect: { name: 'EscuelaOpMainUnits' },
      },
      {
        path: 'units',
        name: 'EscuelaOpMainUnits',
        component: () => import ('./MainUnits.vue'),
      },
    ]
  }
]

export default MainRoutes;
