import type { RouteRecordRaw } from "vue-router"
import Landing from "./Landing.vue";

const MainRoutes:Array<RouteRecordRaw> = [
  {
    path: '',
    component: Landing,
  }
]

export default MainRoutes;
