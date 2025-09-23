import type { RouteRecordRaw } from "vue-router"

const ProgramRoutes:Array<RouteRecordRaw> = [
  {
    path: 'units/:unitId/programs/:programId',
    name: 'EscuelaDocProgram',
    component: () => import ('./layouts/EscuelaDocProgramTemplate.vue'),
    meta: {
      routeParentHistory: [
        {
          label: 'Inicio',
          name: 'EscuelaDocMainRedirect',
        },
        {
          label: 'Unidades',
          name: 'EscuelaDocMainUnits',
        },
        {
          label: 'Programas',
          name: 'EscuelaDocUnitPrograms',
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
        meta: {
          routeChildrenHistory: [
            {
              label: 'Cursos',
            },
          ]
        },
      },
    ]
  }
]

export default ProgramRoutes;
