import type { RouteRecordRaw } from "vue-router"

const ProgramRoutes:Array<RouteRecordRaw> = [
  {
    path: 'programs/:programId',
    name: 'UnidadDocProgram',
    component: () => import ('./layouts/UnidadDocProgramTemplate.vue'),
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
        name: 'UnidadDocProgramRedirect',
        redirect: { name: 'UnidadDocProgramCourses' },
      },
      {
        path: 'courses',
        name: 'UnidadDocProgramCourses',
        component: () => import ('./ProgramCourses.vue'),
      },
    ]
  }
]

export default ProgramRoutes;
