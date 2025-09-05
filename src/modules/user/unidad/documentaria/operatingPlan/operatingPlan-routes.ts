import type { RouteRecordRaw } from "vue-router"

const OperatingPlanRoutes:Array<RouteRecordRaw> = [
  {
    path: 'processes/:processId/operating-plans/:operatingPlanId',
    name: 'UnidadDocOperatingPlan',
    component: () => import ('./layouts/UnidadDocOperatingPlanTemplate.vue'),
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
        name: 'UnidadDocOperatingPlanRedirect',
        redirect: { name: 'UnidadDocOperatingPlanCourses' },
      },
      {
        path: 'courses',
        name: 'UnidadDocOperatingPlanCourses',
        component: () => import ('./ProcessOperatingPlans.vue'),
      },
      {
        path: 'plan-funcionamiento',
        name: 'UnidadDocOperatingPlanPlanFuncionamiento',
        component: () => import ('./OperatingPlanOPFirstTemplate.vue'),
      },
      {
        path: 'proceso-admision',
        name: 'UnidadDocOperatingPlanProcesoAdmision',
        component: () => import ('./OperatingPlanOPSecondTemplate.vue'),
      },
    ]
  }
]

export default OperatingPlanRoutes;
