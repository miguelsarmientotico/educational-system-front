enum OperatingPlanState {
  PENDIENTE = "PENDIENTE",
  EN_REVISION = "EN_REVISION",
  OBSERVADO = "OBSERVADO",
  CORREGIDO = "CORREGIDO",
  PRE_APROBADO = "PRE_APROBADO",
  APROBADO = "APROBADO",
  RECHAZADO = "RECHAZADO",
}

enum OperatingPlanUpdateState {
  ACTIVO = "ACTIVO",
  INACTIVO = "INACTIVO",
}

export { OperatingPlanState, OperatingPlanUpdateState };
