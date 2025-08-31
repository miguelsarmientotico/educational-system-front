import type { RouteRecordRaw } from "vue-router"

const ProcessRoutes:Array<RouteRecordRaw> = [
  {
    path: 'processes/:processId',
    name: 'UnidadDocProcess',
    component: () => import ('./layouts/UnidadDocProcessTemplate.vue'),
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
        name: 'UnidadDocProcessRedirect',
        redirect: { name: 'UnidadDocProcessOperatingPlans' },
      },
      {
        path: 'operating-plans',
        name: 'UnidadDocProcessOperatingPlans',
        component: () => import ('./ProcessOperatingPlans.vue'),
      },
    ]
  }
]

export default ProcessRoutes;
