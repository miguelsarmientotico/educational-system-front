import type { RouteRecordRaw } from "vue-router"

const ProcessUnitRoutes:Array<RouteRecordRaw> = [
  {
    path: 'processes/:processId',
    name: 'EscuelaDocProcessUnit',
    component: () => import ('./layouts/EscuelaDocProcessUnitTemplate.vue'),
    meta: {
      routeParentHistory: [
        {
          name: 'Iniciow',
          url: 'programs',
        }
      ]
    },
    children: [
      {
        path: '',
        name: 'EscuelaDocProcessUnitRedirect',
        redirect: { name: 'EscuelaDocProcessUnitUnits' },
      },
      {
        path: 'operating-plan',
        name: 'EscuelaDocProcessUnitOperatingPlan',
        component: () => import ('./ProcessUnitOperatingPlans.vue'),
      },
    ]
  }
]

export default ProcessUnitRoutes;
