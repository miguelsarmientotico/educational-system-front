import type { RouteRecordRaw } from "vue-router"
import DocumentariaRoutes from "./documentaria/documentaria-routes";
import OperativaRoutes from "./operativa/operativa-routes";

const EscuelaRoutes:Array<RouteRecordRaw> = [
  {
    path: '',
    redirect: { name: 'EscuelaDocMainRedirect' }
  },
  {
    path: 'doc',
    name: 'EscuelaDoc',
    component: () => import('@/core/components/organisms/ContainerView.vue'),
    children: DocumentariaRoutes
  },
  {
    path: 'op',
    name: 'EscuelaOp',
    component: () => import('@/core/components/organisms/ContainerView.vue'),
    children: OperativaRoutes
  }
]

export default EscuelaRoutes;
