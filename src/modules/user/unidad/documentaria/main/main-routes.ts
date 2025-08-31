import type { RouteRecordRaw } from "vue-router"

const MainRoutes:Array<RouteRecordRaw> = [
  {
    path: '',
    name: 'UnidadDocMain',
    component: () => import ('./layouts/UnidadDocMainTemplate.vue'),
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
        name: 'UnidadDocMainRedirect',
        redirect: { name: 'UnidadDocMainPrograms' },
      },
      {
        path: 'programs',
        name: 'UnidadDocMainPrograms',
        component: () => import ('./MainPrograms.vue'),
      },
      {
        path: 'processes',
        name: 'UnidadDocMainProcesses',
        component: () => import ('./MainProcesses.vue'),
      },
    ]
  }
]

export default MainRoutes;
