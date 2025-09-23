import type { RouteRecordRaw } from "vue-router"

const ProcessUnitRoutes:Array<RouteRecordRaw> = [
  {
    path: 'processes/:processId/units/:processUnitId',
    name: 'EscuelaDocProcessUnit',
    component: () => import ('./layouts/EscuelaDocProcessUnitTemplate.vue'),
    meta: {
      routeParentHistory: [
        {
          label: 'Inicio',
          name: 'EscuelaDocMainRedirect',
        },
        {
          label: 'Procesos',
          name: 'EscuelaDocMainProcesses',
        },
        {
          label: 'Unidades',
          name: 'EscuelaDocProcessUnits',
        }
      ]
    },
    children: [
      {
        path: '',
        name: 'EscuelaDocProcessUnitRedirect',
        redirect: { name: 'EscuelaDocProcessUnitOperatingPlans' },
      },
      {
        path: 'operating-plans',
        name: 'EscuelaDocProcessUnitOperatingPlans',
        component: () => import ('./ProcessUnitOperatingPlans.vue'),
        meta: {
          routeChildrenHistory: [
            {
              label: 'Planes de Funcionamiento',
            }
          ]
        },
      },
    ]
  }
]

export default ProcessUnitRoutes;
