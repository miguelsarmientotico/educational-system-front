import type { RouteRecordRaw } from "vue-router"

const MainRoutes:Array<RouteRecordRaw> = [
  {
    path: '',
    name: 'InvitadoMain',
    component: () => import ('./layouts/InvitadoMainTemplate.vue'),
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
        redirect: { name: 'InvitadoMainUnits' },
      },
      {
        path: 'units',
        name: 'InvitadoMainUnits',
        component: () => import ('./MainUnits.vue'),
      },
    ]
  }
]

export default MainRoutes;
