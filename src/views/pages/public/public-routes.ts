import type { RouteRecordRaw } from 'vue-router';
import AuthRoutes from './auth/auth-routes';
import MainRoutes from './main/main-routes';

const PublicRoutes: RouteRecordRaw[] = [
  ...MainRoutes,
  ...AuthRoutes,
];

export default PublicRoutes;
