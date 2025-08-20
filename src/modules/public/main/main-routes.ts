import type { RouteRecordRaw } from "vue-router"
import Landing from "./Landing.vue";
import TheAccess from "./TheAccess.vue";
import TheError from "./TheError.vue";
import NotFound from "./NotFound.vue";

const MainRoutes:Array<RouteRecordRaw> = [
  {
    path: '',
    name: 'Landing',
    component: Landing,
  },
  {
    path: 'access',
    name: 'Access',
    component: TheAccess,
  },
  {
    path: 'error',
    name: 'Error',
    component: TheError,
  },
  {
    path: 'not-found',
    name: 'NotFound',
    component: NotFound,
  },
]

export default MainRoutes;
