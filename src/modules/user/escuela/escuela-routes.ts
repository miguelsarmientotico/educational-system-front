import type { RouteRecordRaw } from "vue-router"
import DocumentariaRoutes from "./documentaria/documentaria-routes";

const EscuelaRoutes:Array<RouteRecordRaw> = [
  {
    path: 'doc',
    name: 'EscuelaDocumentaria',
    component: () => import('@/core/components/organisms/ContainerView.vue'),
    children: DocumentariaRoutes
  }
]

export default EscuelaRoutes;
