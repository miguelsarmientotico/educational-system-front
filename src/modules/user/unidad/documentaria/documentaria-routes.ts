import type { RouteRecordRaw } from "vue-router"
import MainRoutes from "./main/main-routes";

const DocumentariaRoutes:Array<RouteRecordRaw> = [
  ...MainRoutes,
  /*
  {
    path: 'unit/:unitId',
    name: 'UnidadDocumentariaUnidad',
    component: () => import ('./layouts/MainTemplate.vue'),
    children: MainRoutes
  },
  {
    path: 'unit/:unitId/program/:programId',
    name: 'UnidadDocumentariaUnidadPrograma',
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
  */
]

export default DocumentariaRoutes;
