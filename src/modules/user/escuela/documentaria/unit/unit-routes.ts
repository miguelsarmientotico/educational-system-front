import type { RouteRecordRaw } from "vue-router"

const UnitRoutes:Array<RouteRecordRaw> = [
  {
    path: 'units/:unitId',
    name: 'EscuelaDocUnit',
    component: () => import ('./layouts/EscuelaDocUnitTemplate.vue'),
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
        name: 'EscuelaDocUnitRedirect',
        redirect: { name: 'EscuelaDocUnitPrograms' },
      },
      {
        path: 'programs',
        name: 'EscuelaDocUnitPrograms',
        component: () => import ('./UnitPrograms.vue'),
      },
    ]
  }
]

export default UnitRoutes;
