import type { RouteRecordRaw } from "vue-router"

const OperatingPlanRoutes:Array<RouteRecordRaw> = [
  {
    path: 'processes/:processId/units/:processUnitId/operating-plans/:operatingPlanId',
    name: 'EscuelaDocOperatingPlan',
    component: () => import ('./layouts/EscuelaDocProgramTemplate.vue'),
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
        },
        {
          label: 'Planes de Funcionamiento',
          name: 'EscuelaDocProcessUnitOperatingPlans',
        },
      ]
    },
    children: [
      {
        path: '',
        name: 'EscuelaDocOperatingPlanRedirect',
        redirect: { name: 'EscuelaDocOperatingPlanCourses' },
      },
      {
        path: 'courses',
        name: 'EscuelaDocOperatingPlanCourses',
        component: () => import ('./OperatingPlanOPCourses.vue'),
        meta: {
          routeChildrenHistory: [
            {
              label: 'Cursos',
            }
          ]
        },
      },
    ]
  }
]

export default OperatingPlanRoutes;
