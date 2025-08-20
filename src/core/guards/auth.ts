import { useSessionStore } from "@/core/store/session";
import type { NavigationGuardNext, RouteLocationNormalized } from "vue-router";
import { useAccountStore } from "../store/account";
import type { Role } from "../enums/role";
import { useAuthService } from "../services/auth-service";
const roleRedirects: Record<string, string> = {
  'Superadmin': '/su',
  'EscuelaAdmin': '/es',
  'EscuelaUser': '/es',
  'UnidadAdmin': '/un',
  'UnidadUser': '/un',
  'Docente': '/do',
  'Alumno': '/al',
  'Invitado': '/in'
}
interface RouteMeta {
  requiresAuth?: boolean;
  requiresRole?: Role[];
  [key: string]: unknown;
  [key: symbol]: unknown;
}
interface CustomRouteLocationNormalized extends RouteLocationNormalized {
  meta: RouteMeta
}
export function globalAuthGuard(
  to: CustomRouteLocationNormalized,
  from: RouteLocationNormalized,
) {
  const requiresAuth = (to.matched.some(record => (record.meta as RouteMeta).requiresAuth as boolean | undefined));
  const session = useSessionStore();
  const account = useAccountStore();
  const authService = useAuthService();
  const isAuthenticated = !!session.token;
  if (requiresAuth && !isAuthenticated) {
    return {name: 'Login'};
  } else if (!requiresAuth && isAuthenticated && to.name === 'Login') {
    const accountStore = useAccountStore();
    const path = roleRedirects[accountStore.profile.role as string];
    if (path) {
      return path;
    } else {
      authService.logout();
    }
  }
  const requiredRoles = to.matched
  .flatMap(record => (record.meta as RouteMeta).requiresRole || [])
  .filter((role): role is Role => !!role)
  if (requiredRoles.length === 0) {
    return
  }
  const userRole = account.profile.role
  if (userRole && requiredRoles.includes(userRole)) {
    return
  }
  return { name: 'Access' }
}
