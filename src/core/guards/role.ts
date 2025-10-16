import { useSessionStore } from "@/core/store/session";
import type { NavigationGuardNext, RouteLocationNormalized } from "vue-router";
import { useAccountStore } from "../store/account";
interface RouteMeta {
  requiresAuth?: boolean;
  [key: string]: unknown;
  [key: symbol]: unknown;
}
interface CustomRouteLocationNormalized extends RouteLocationNormalized {
  meta: RouteMeta
}
export function roleGuard(
  to: CustomRouteLocationNormalized,
  from: RouteLocationNormalized,
  next: NavigationGuardNext,
): void {
  const requiresAuth = (to.matched.some(record => (record.meta as RouteMeta).requiresAuth as boolean | undefined));
  const session = useSessionStore();
  const isAuthenticated = !!session.token;
  if (requiresAuth && !isAuthenticated) {
    next('/login');
  } else if (!requiresAuth && isAuthenticated && to.name === 'Login') {
    const accountStore = useAccountStore();
    switch(accountStore.profile.role) {
      case 'Superadmin': {
        next('/su');
        break;
      }
      case 'EscuelaAdmin': {
        next('/es');
        break;
      }
      case 'EscuelaUser': {
        next('/es');
        break;
      }
      case 'UnidadAdmin': {
        next('/un');
        break;
      }
      case 'UnidadUser': {
        next('/un');
        break;
      }
      case 'Docente': {
        next('/do');
        break;
      }
      case 'Alumno': {
        next('/al');
        break;
      }
      case 'Invitado': {
        next('/in');
        break;
      }
      default: {
        console.log('cerrar sesion');
        break;
      }
    }
    next('/');
  }
  const requiresRole = (to.matched.some(record => (record.meta as RouteMeta).requiresRole as string | undefined));
  if (to.meta.roles && !hasRequiredRoles(to.meta.roles)) {
    next('/forbidden')
  } else {
    next()
  }

  next();
}
