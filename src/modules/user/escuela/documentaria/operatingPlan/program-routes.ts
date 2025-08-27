import type { RouteRecordRaw } from "vue-router"

const ProgramRoutes:Array<RouteRecordRaw> = [
  {
    path: 'units/:unitId/programs/:programId',
    name: 'EscuelaDocProgram',
    component: () => import ('./layouts/EscuelaDocProgramTemplate.vue'),
    meta: {
      routeParentHistory: [
        {
          name: 'Iniciow',
          url: 'courses',
        }
      ]
    },
    children: [
      {
        path: '',
        name: 'EscuelaDocProgramRedirect',
        redirect: { name: 'EscuelaDocProgramPrograms' },
      },
      {
        path: 'courses',
        name: 'EscuelaDocProgramPrograms',
        component: () => import ('./ProgramCourses.vue'),
      },
    ]
  }
]

export default ProgramRoutes;
