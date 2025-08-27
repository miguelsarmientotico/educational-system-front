import type { RouteRecordRaw } from "vue-router"

const ProcessRoutes:Array<RouteRecordRaw> = [
  {
    path: 'processes/:processId',
    name: 'EscuelaDocProcess',
    component: () => import ('./layouts/EscuelaDocProcessTemplate.vue'),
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
        name: 'EscuelaDocProcessRedirect',
        redirect: { name: 'EscuelaDocProcessUnits' },
      },
      {
        path: 'units',
        name: 'EscuelaDocProcessUnits',
        component: () => import ('./ProcessUnits.vue'),
      },
    ]
  }
]

export default ProcessRoutes;
