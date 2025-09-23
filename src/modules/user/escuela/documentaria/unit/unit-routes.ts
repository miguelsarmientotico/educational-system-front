import type { RouteRecordRaw } from "vue-router"

const UnitRoutes:Array<RouteRecordRaw> = [
  {
    path: 'units/:unitId',
    name: 'EscuelaDocUnit',
    component: () => import ('./layouts/EscuelaDocUnitTemplate.vue'),
    meta: {
      routeParentHistory: [
        {
          label: 'Inicio',
          name: 'EscuelaDocMainRedirect',
        },
        {
          label: 'Unidades',
          name: 'EscuelaDocMainUnits',
        }
      ]
    },
    children: [
      {
        path: '',
        name: 'EscuelaDocUnitRedirect',
        redirect: { name: 'EscuelaDocUnitPrograms' },
      },
      {
        path: 'programs',
        name: 'EscuelaDocUnitPrograms',
        component: () => import ('./UnitPrograms.vue'),
        meta: {
          routeChildrenHistory: [
            {
              label: 'Programas',
            },
          ]
        },
      },
    ]
  }
]

export default UnitRoutes;
