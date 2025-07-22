import type { RouteRecordRaw } from "vue-router"
import Login from "./Login.vue";

const AuthRoutes:Array<RouteRecordRaw> = [
  {
    path: 'login',
    component: Login,
  },
]

export default AuthRoutes;
