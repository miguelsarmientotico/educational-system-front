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
        redirect: { name: 'SuperadminMainUsers' },
      },
      {
        path: 'users',
        name: 'SuperadminMainUsers',
        component: () => import ('./MainUsers.vue'),
      },
    ]
  }
]

export default MainRoutes;
