import type { RouteRecordRaw } from "vue-router"
import MainRoutes from "./main/main-routes";
import { sidebarOptions, sidebarTitle } from "./components/sidebarConfig";

const SuperadminRoutes:Array<RouteRecordRaw> = [
  {
    path: '',
    name: 'SuperadminMain',
    component: () => import ('./layouts/MainTemplate.vue'),
    children: MainRoutes
  }
]

export default SuperadminRoutes;
