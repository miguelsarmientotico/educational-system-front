import type { RouteRecordRaw } from "vue-router"

const MainRoutes:Array<RouteRecordRaw> = [
  {
    path: '',
    name: 'AlumnoMain',
    component: () => import ('./layouts/AlumnoMainTemplate.vue'),
    meta: {
      routeParentHistory: [
        {
          name: 'Inicio',
          url: 'units',
        }
      ]
    },
    children: [
      {
        path: '',
        name: 'AlumnoMainRedirect',
        redirect: { name: 'AlumnoMainUnits' },
      },
      {
        path: 'units',
        name: 'AlumnoMainUnits',
        component: () => import ('./MainUnits.vue'),
      },
    ]
  }
]

export default MainRoutes;
