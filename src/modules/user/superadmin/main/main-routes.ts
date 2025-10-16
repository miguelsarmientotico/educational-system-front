import type { RouteRecordRaw } from "vue-router"

const MainRoutes:Array<RouteRecordRaw> = [
  {
    path: '',
    component: () => import ('./layouts/SuperadminMainTemplate.vue'),
    meta: {
      routeParentHistory: [
        {
          label: 'Inicio',
          name: 'SuperadminMain',
        },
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
        meta: {
          routeChildrenHistory: [
            {
              label: 'Usuarios',
            }
          ]
        },
      },
    ]
  }
]

export default MainRoutes;
