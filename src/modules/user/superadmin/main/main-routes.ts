import type { RouteRecordRaw } from "vue-router"

const MainRoutes:Array<RouteRecordRaw> = [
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

export default MainRoutes;
