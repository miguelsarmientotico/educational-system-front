import type { RouteRecordRaw } from "vue-router"
import DocumentariaRoutes from "./documentaria/documentaria-routes";
import OperativaRoutes from "./operativa/operativa-routes";

const UnidadRoutes:Array<RouteRecordRaw> = [
  {
    path: '',
    redirect: { name: 'UnidadDocMainRedirect' }
  },
  {
    path: 'doc',
    name: 'UnidadDoc',
    component: () => import('@/core/components/organisms/ContainerView.vue'),
    children: DocumentariaRoutes
  },
  {
    path: 'op',
    name: 'UnidadOp',
    component: () => import('@/core/components/organisms/ContainerView.vue'),
    children: OperativaRoutes
  }
]

export default UnidadRoutes;
