import type { RouteRecordRaw } from "vue-router"
import DocumentariaRoutes from "./documentaria/documentaria-routes";

const UnidadRoutes:Array<RouteRecordRaw> = [
  {
    path: 'doc',
    name: 'UnidadDocumentaria',
    component: () => import('@/core/components/organisms/ContainerView.vue'),
    children: DocumentariaRoutes
  }
]

export default UnidadRoutes;
