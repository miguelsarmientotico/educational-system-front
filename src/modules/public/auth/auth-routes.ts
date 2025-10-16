import type { RouteRecordRaw } from "vue-router"
import AppLogin from "./AppLogin.vue";
import AppCallback from "./AppCallback.vue";

const AuthRoutes:Array<RouteRecordRaw> = [
  {
    path: '/login',
    name: 'Login',
    component: AppLogin,
  },
  {
    path: '/auth/callback',
    component: AppCallback,
  },
]

export default AuthRoutes;
