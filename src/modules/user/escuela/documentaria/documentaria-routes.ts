import type { RouteRecordRaw } from "vue-router"
import MainRoutes from "./main/main-routes";
import UnitRoutes from "./unit/unit-routes";
import ProgramRoutes from "./program/program-routes";
import ProcessRoutes from "./process/process-routes";
import ProcessUnitRoutes from "./processUnit/processUnit-routes";
import OperatingPlanRoutes from "./operatingPlan/operatingPlan-routes";

const DocumentariaRoutes:Array<RouteRecordRaw> = [
  ...MainRoutes,
  ...UnitRoutes,
  ...ProgramRoutes,
  ...ProcessRoutes,
  ...ProcessUnitRoutes,
  ...OperatingPlanRoutes,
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
