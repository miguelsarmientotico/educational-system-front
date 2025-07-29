import type { RouteRecordRaw } from "vue-router";
import SuperadminRoutes from "./superadmin/superadmin-routes.ts";
import EscuelaRoutes from "./escuela/escuela-routes.ts";
import UnidadRoutes from "./unidad/unidad-routes.ts";
import DocenteRoutes from "./docente/docente-routes.ts";
import AlumnoRoutes from "./alumno/alumno-routes.ts";

const UserRoutes:Array<RouteRecordRaw> = [
  {
    path: 'su',
    name: 'Superadmin',
    component: () => import('@/core/components/organisms/ContainerView.vue'),
    children: SuperadminRoutes,
  },
  {
    path: 'es',
    name: 'Escuela',
    component: () => import('@/core/components/organisms/ContainerView.vue'),
    children: EscuelaRoutes,
  },
  /*
  {
    path: 'un',
    component: () => import('@/router/ContainerView.vue'),
    children: UnidadRoutes,
  },
  {
    path: 'do',
    component: () => import('@/router/ContainerView.vue'),
    children: DocenteRoutes,
  },
  {
    path: 'al',
    component: () => import('@/router/ContainerView.vue'),
    children: AlumnoRoutes,
  },
  */
]

export default UserRoutes;
