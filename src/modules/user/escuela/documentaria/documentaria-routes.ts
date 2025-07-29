import type { RouteRecordRaw } from "vue-router"
import MainRoutes from "./main/main-routes";

const DocumentariaRoutes:Array<RouteRecordRaw> = [
  {
    path: '',
    name: 'EscuelaDocumentariaMain',
    component: () => import ('./layouts/MainTemplate.vue'),
    children: MainRoutes
  },
  /*
  {
    path: 'unit/:unitId',
    name: 'EscuelaDocumentariaUnidad',
    component: () => import ('./layouts/MainTemplate.vue'),
    children: MainRoutes
  },
  {
    path: 'unit/:unitId/program/:programId',
    name: 'EscuelaDocumentariaUnidadPrograma',
    component: () => import ('./layouts/MainTemplate.vue'),
    children: MainRoutes
  },
  {
    path: 'process/:processId',
    name: 'EscuelaDocumentariaProceso',
    component: () => import ('./layouts/MainTemplate.vue'),
    children: MainRoutes
  },
  {
    path: 'process/:processId/unit/:unitId',
    name: 'EscuelaDocumentariaProcesoUnidad',
    component: () => import ('./layouts/MainTemplate.vue'),
    children: MainRoutes
  },
  {
    path: 'process/:processId/unit/:unitId/operatingPlan/:operatingPlanId',
    name: 'EscuelaDocumentariaProcesoUnidadPlanFuncionamiento',
    component: () => import ('./layouts/MainTemplate.vue'),
    children: MainRoutes
  },
  */
]

export default DocumentariaRoutes;
