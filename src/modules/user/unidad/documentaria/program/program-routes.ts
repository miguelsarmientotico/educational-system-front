import type { RouteRecordRaw } from "vue-router"

const ProgramRoutes:Array<RouteRecordRaw> = [
  {
    path: 'programs/:programId',
    name: 'UnidadDocProgram',
    component: () => import ('./layouts/UnidadDocProgramTemplate.vue'),
    meta: {
      routeParentHistory: [
        {
          label: 'Inicio',
          name: 'UnidadDocMainRedirect',
        },
        {
          label: 'Programas',
          name: 'UnidadDocMainPrograms',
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
        meta: {
          routeChildrenHistory: [
            {
              label: 'Cursos',
            }
          ]
        }
      },
    ]
  }
]

export default ProgramRoutes;
