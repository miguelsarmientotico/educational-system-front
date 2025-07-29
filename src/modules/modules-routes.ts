import type { RouteRecordRaw } from 'vue-router';
import PublicRoutes from './public/public-routes';
import UserRoutes from './user/user-routes';

const ModulesRoutes: RouteRecordRaw[] = [
  {
    path: '/',
    name: 'root',
    children: [
      ...PublicRoutes,
      ...UserRoutes,
    ]
  }
];

export default ModulesRoutes;
