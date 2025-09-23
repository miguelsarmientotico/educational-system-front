import type { RouteRecordRaw } from "vue-router"

const ProcessRoutes:Array<RouteRecordRaw> = [
  {
    path: 'processes/:processId',
    name: 'UnidadDocProcess',
    component: () => import ('./layouts/UnidadDocProcessTemplate.vue'),
    meta: {
      routeParentHistory: [
        {
          label: 'Inicio',
          name: 'UnidadDocMainRedirect',
        },
        {
          label: 'Procesos',
          name: 'UnidadDocMainProcesses',
        }
      ]
    },
    children: [
      {
        path: '',
        name: 'UnidadDocProcessRedirect',
        redirect: { name: 'UnidadDocProcessOperatingPlans' },
      },
      {
        path: 'operating-plans',
        name: 'UnidadDocProcessOperatingPlans',
        component: () => import ('./ProcessOperatingPlans.vue'),
        meta: {
          routeChildrenHistory: [
            {
              label: 'Planes de Funcionamiento',
            }
          ]
        }
      },
    ]
  }
]

export default ProcessRoutes;
