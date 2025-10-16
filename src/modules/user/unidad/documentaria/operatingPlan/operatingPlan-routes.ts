import type { RouteRecordRaw } from "vue-router"

const OperatingPlanRoutes:Array<RouteRecordRaw> = [
  {
    path: 'processes/:processId/operating-plans/:operatingPlanId',
    name: 'UnidadDocOperatingPlan',
    component: () => import ('./layouts/UnidadDocOperatingPlanTemplate.vue'),
    meta: {
      routeParentHistory: [
        {
          label: 'Inicio',
          name: 'UnidadDocMainRedirect',
        },
        {
          label: 'Procesos',
          name: 'UnidadDocMainProcesses',
        },
        {
          label: 'Planes de Funcionamiento',
          name: 'UnidadDocProcessOperatingPlans',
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
        component: () => import ('./OperatingPlanOPCourses.vue'),
        meta: {
          routeChildrenHistory: [
            {
              label: 'Cursos',
            }
          ]
        }
      },
      {
        path: 'plan-funcionamiento',
        name: 'UnidadDocOperatingPlanPlanFuncionamiento',
        component: () => import ('./OperatingPlanOPFirstTemplate.vue'),
        meta: {
          routeChildrenHistory: [
            {
              label: 'Plan de Funcionamiento',
            }
          ]
        }
      },
      {
        path: 'proceso-admision',
        name: 'UnidadDocOperatingPlanProcesoAdmision',
        component: () => import ('./OperatingPlanOPSecondTemplate.vue'),
        meta: {
          routeChildrenHistory: [
            {
              label: 'Proceso de Admision',
            }
          ]
        }
      },
      {
        path: 'downloads',
        name: 'UnidadDocOperatingPlanDescargas',
        component: () => import ('./OperatingPlanOPDownloads.vue'),
        meta: {
          routeChildrenHistory: [
            {
              label: 'Descargas',
            }
          ]
        }
      },
    ]
  }
]

export default OperatingPlanRoutes;
