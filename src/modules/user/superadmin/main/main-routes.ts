import type { RouteRecordRaw } from "vue-router"

const MainRoutes:Array<RouteRecordRaw> = [
  {
    path: '',
    component: () => import ('./layouts/SuperadminMainTemplate.vue'),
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
        name: 'SuperadminMain',
        redirect: { name: 'SuperadminMainUnits' },
      },
      {
        path: '',
        name: 'SuperadminMainUsers',
        component: () => import ('./MainUsers.vue'),
      },
      {
        path: 'units',
        name: 'SuperadminMainUnits',
        component: () => import ('./MainUnits.vue'),
      },
    ]
  }
]

export default MainRoutes;
