import type { RouteRecordRaw } from 'vue-router';
import AuthRoutes from './auth/auth-routes';
import MainRoutes from './main/main-routes';
import DemoRoutes from './demo/demo-routes';

const PublicRoutes: RouteRecordRaw[] = [
  ...MainRoutes,
  ...AuthRoutes,
  ...DemoRoutes,
];

export default PublicRoutes;
