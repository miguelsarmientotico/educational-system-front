import type { RouteRecordRaw } from "vue-router"

const MainRoutes:Array<RouteRecordRaw> = [
  {
    path: '',
    name: 'UnidadDocMain',
    component: () => import ('./layouts/UnidadDocMainTemplate.vue'),
    meta: {
      routeParentHistory: [
        {
          label: 'Inicio',
          name: 'UnidadDocMainRedirect',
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
        meta: {
          routeChildrenHistory: [
            {
              label: 'Programas',
            }
          ]
        }
      },
      {
        path: 'processes',
        name: 'UnidadDocMainProcesses',
        component: () => import ('./MainProcesses.vue'),
        meta: {
          routeChildrenHistory: [
            {
              label: 'Procesos',
            }
          ]
        }
      },
    ]
  }
]

export default MainRoutes;
