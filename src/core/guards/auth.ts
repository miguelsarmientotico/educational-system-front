import { useSessionStore } from "@/core/store/session";
import type { NavigationGuardNext, RouteLocationNormalized } from "vue-router";
interface RouteMeta {
  requiresAuth?: boolean;
  [key: string]: unknown;
  [key: symbol]: unknown;
}
interface CustomRouteLocationNormalized extends RouteLocationNormalized {
  meta: RouteMeta
}
export function globalAuthGuard(
  to: CustomRouteLocationNormalized,
  from: RouteLocationNormalized,
  next: NavigationGuardNext,
): void {
  const requiresAuth = (to.matched.some(record => (record.meta as RouteMeta).requiresAuth as boolean | undefined));
  const session = useSessionStore();
  const isAuthenticated = !!session.token;
  if (requiresAuth && !isAuthenticated) {
    next('/login');
  } else if (!requiresAuth && isAuthenticated && to.name === 'login') {
    next('/dashboard');
  } else {
    next();
  }
}
