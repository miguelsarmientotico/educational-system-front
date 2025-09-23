import type { RouteRecordRaw } from "vue-router"

const ProcessRoutes:Array<RouteRecordRaw> = [
  {
    path: 'processes/:processId',
    name: 'EscuelaDocProcess',
    component: () => import ('./layouts/EscuelaDocProcessTemplate.vue'),
    meta: {
      routeParentHistory: [
        {
          label: 'Inicio',
          name: 'EscuelaDocMainRedirect',
        },
        {
          label: 'Procesos',
          name: 'EscuelaDocMainProcesses',
        }
      ]
    },
    children: [
      {
        path: '',
        name: 'EscuelaDocProcessRedirect',
        redirect: { name: 'EscuelaDocProcessUnits' },
      },
      {
        path: 'units',
        name: 'EscuelaDocProcessUnits',
        component: () => import ('./ProcessUnits.vue'),
        meta: {
          routeChildrenHistory: [
            {
              label: 'Unidades',
            }
          ]
        },
      },
    ]
  }
]

export default ProcessRoutes;
