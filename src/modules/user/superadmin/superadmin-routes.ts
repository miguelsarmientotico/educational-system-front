import type { RouteRecordRaw } from "vue-router"
import MainRoutes from "./main/main-routes";

const SuperadminRoutes:Array<RouteRecordRaw> = [
  ...MainRoutes
]

export default SuperadminRoutes;
