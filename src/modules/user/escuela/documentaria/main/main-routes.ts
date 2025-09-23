import type { RouteRecordRaw } from "vue-router"

const MainRoutes:Array<RouteRecordRaw> = [
  {
    path: '',
    name: 'EscuelaDocMain',
    component: () => import ('./layouts/EscuelaDocMainTemplate.vue'),
    meta: {
      routeParentHistory: [
        {
          label: 'Inicio',
          name: 'EscuelaDocMainRedirect',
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
        meta: {
          routeChildrenHistory: [
            {
              label: 'Unidades',
            }
          ]
        }
      },
      {
        path: 'processes',
        name: 'EscuelaDocMainProcesses',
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
