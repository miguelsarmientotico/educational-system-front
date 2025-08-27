import type { RouteRecordRaw } from "vue-router"

const MainRoutes:Array<RouteRecordRaw> = [
  {
    path: '',
    name: 'EscuelaDocMain',
    component: () => import ('./layouts/EscuelaDocMainTemplate.vue'),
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
        name: 'EscuelaDocMainRedirect',
        redirect: { name: 'EscuelaDocMainUnits' },
      },
      {
        path: 'units',
        name: 'EscuelaDocMainUnits',
        component: () => import ('./MainUnits.vue'),
      },
      {
        path: 'processes',
        name: 'EscuelaDocMainProcesses',
        component: () => import ('./MainProcesses.vue'),
      },
    ]
  }
]

export default MainRoutes;
