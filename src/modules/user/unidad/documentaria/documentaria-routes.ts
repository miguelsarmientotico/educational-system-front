import type { RouteRecordRaw } from "vue-router"
import MainRoutes from "./main/main-routes";

const DocumentariaRoutes:Array<RouteRecordRaw> = [
  {
    path: '',
    name: 'UnidadDocumentariaMain',
    component: () => import ('./layouts/MainTemplate.vue'),
    children: MainRoutes
  },
  {
    path: 'program/:programId',
    name: 'UnidadDocumentariaPrograma',
    component: () => import ('./layouts/MainTemplate.vue'),
    children: MainRoutes
  },
  {
    path: 'process/:processId',
    name: 'UnidadDocumentariaProceso',
    component: () => import ('./layouts/MainTemplate.vue'),
    children: MainRoutes
  },
  {
    path: 'process/:processId/unit/:unitId',
    name: 'UnidadDocumentariaProcesoUnidad',
    component: () => import ('./layouts/MainTemplate.vue'),
    children: MainRoutes
  },
  {
    path: 'process/:processId/unit/:unitId/operatingPlan/:operatingPlanId',
    name: 'UnidadDocumentariaProcesoUnidadPlanFuncionamiento',
    component: () => import ('./layouts/MainTemplate.vue'),
    children: MainRoutes
  },
]

export default DocumentariaRoutes;
