import type { RouteRecordRaw } from "vue-router";
import SuperadminRoutes from "./superadmin/superadmin-routes.ts";
import EscuelaRoutes from "./escuela/escuela-routes.ts";
import UnidadRoutes from "./unidad/unidad-routes.ts";
import DocenteRoutes from "./docente/docente-routes.ts";
import AlumnoRoutes from "./alumno/alumno-routes.ts";
import InvitadoRoutes from "./invitado/invitado-routes.ts";
import { Role } from "@/core/enums/role.ts";

const UserRoutes:Array<RouteRecordRaw> = [
  {
    path: 'su',
    name: 'Superadmin',
    component: () => import('@/core/components/organisms/ContainerView.vue'),
    children: SuperadminRoutes,
    meta: {
      requiresAuth: true,
      requiresRole: [Role.Superadmin],
    },
  },
  {
    path: 'es',
    name: 'Escuela',
    component: () => import('@/core/components/organisms/ContainerView.vue'),
    children: EscuelaRoutes,
    meta: {
      requiresAuth: true,
      requiresRole: [Role.EscuelaAdmin, Role.EscuelaUser],
    },
  },
  {
    path: 'un',
    name: 'Unidad',
    component: () => import('@/core/components/organisms/ContainerView.vue'),
    children: UnidadRoutes,
    meta: {
      requiresAuth: true,
      requiresRole: [Role.UnidadAdmin, Role.UnidadUser],
    },
  },
  {
    path: 'do',
    component: () => import('@/core/components/organisms/ContainerView.vue'),
    name: 'Docente',
    children: DocenteRoutes,
    meta: {
      requiresAuth: true,
      requiresRole: [Role.Docente],
    },
  },
  {
    path: 'al',
    name: 'Alumno',
    component: () => import('@/core/components/organisms/ContainerView.vue'),
    children: AlumnoRoutes,
    meta: {
      requiresAuth: true,
      requiresRole: [Role.Alumno],
    },
  },
  {
    path: 'in',
    name: 'Invitado',
    component: () => import('@/core/components/organisms/ContainerView.vue'),
    children: InvitadoRoutes,
    meta: {
      requiresAuth: true,
      requiresRole: [Role.Invitado],
    },
  },
]

export default UserRoutes;
