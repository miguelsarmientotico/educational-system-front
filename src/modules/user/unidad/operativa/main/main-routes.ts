import type { RouteRecordRaw } from "vue-router"

const MainRoutes:Array<RouteRecordRaw> = [
  {
    path: '',
    name: 'UnidadOpMain',
    component: () => import ('./layouts/UnidadOpMainTemplate.vue'),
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
        redirect: { name: 'UnidadOpMainUnits' },
      },
      {
        path: 'units',
        name: 'UnidadOpMainUnits',
        component: () => import ('./MainUnits.vue'),
      },
    ]
  }
]

export default MainRoutes;
