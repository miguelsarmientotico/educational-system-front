import * as yup from 'yup';

// Esquemas para las clases anidadas
export const estudianteSemestreSchema = yup.object().shape({
  anio: yup.string().required('El año es requerido'),
  porcentaje: yup.number().required('El porcentaje es requerido').min(0, 'El porcentaje no puede ser negativo'),
  semestre: yup.string().required('El semestre es requerido'),
  estudiantes: yup.number().required('El número de estudiantes es requerido').min(0, 'El número de estudiantes no puede ser negativo')
});

export const ingresoSchema = yup.object().shape({
  anio: yup.string().required('El año es requerido'),
  semestre: yup.string().required('El semestre es requerido'),
  monto: yup.number().required('El monto es requerido').min(0, 'El monto no puede ser negativo')
});

export const flujoIngresoSchema = yup.object().shape({
  concepto: yup.string().required('El concepto es requerido'),
  cantidad: yup.number().required('La cantidad es requerida').min(0, 'La cantidad no puede ser negativa'),
  monto_personal: yup.number().required('El monto personal es requerido').min(0, 'El monto personal no puede ser negativo'),
  ingresos: yup.array().of(ingresoSchema).default([])
});

export const egresoSchema = yup.object().shape({
  anio: yup.string().required('El año es requerido'),
  semestre: yup.string().required('El semestre es requerido'),
  monto: yup.number().required('El monto es requerido').min(0, 'El monto no puede ser negativo')
});

export const flujoEgresoSchema = yup.object().shape({
  concepto: yup.string().required('El concepto es requerido'),
  cantidad: yup.number().required('La cantidad es requerida').min(0, 'La cantidad no puede ser negativa'),
  monto_personal: yup.number().required('El monto personal es requerido').min(0, 'El monto personal no puede ser negativo'),
  egresos: yup.array().of(egresoSchema).default([])
});

export const cajaSchema = yup.object().shape({
  anio: yup.string().required('El año es requerido'),
  semestre: yup.number().required('El semestre es requerido').min(1, 'El semestre debe ser al menos 1').max(2, 'El semestre no puede ser mayor a 2'),
  ingreso: yup.number().required('El ingreso es requerido').min(0, 'El ingreso no puede ser negativo'),
  egreso: yup.number().required('El egreso es requerido').min(0, 'El egreso no puede ser negativo'),
  flujoCaja: yup.number().required('El flujo de caja es requerido')
});

export const dIngresoSchema = yup.object().shape({
  anio: yup.string().required('El año es requerido'),
  semestre: yup.string().required('El semestre es requerido'),
  monto: yup.number().required('El monto es requerido').min(0, 'El monto no puede ser negativo')
});

export const distribucionIngresoSchema = yup.object().shape({
  concepto: yup.string().required('El concepto es requerido'),
  porcentaje: yup.number().required('El porcentaje es requerido').min(0, 'El porcentaje no puede ser negativo').max(100, 'El porcentaje no puede ser mayor a 100'),
  cantidad: yup.number().required('La cantidad es requerida').min(0, 'La cantidad no puede ser negativa'),
  ingresos: yup.array().of(dIngresoSchema).default([])
});

export const necesidadSchema = yup.object().shape({
  anio: yup.string().required('El año es requerido'),
  semestre: yup.string().required('El semestre es requerido'),
  cantidad: yup.number().required('La cantidad es requerida').min(0, 'La cantidad no puede ser negativa')
});

export const necesidadAulaSchema = yup.object().shape({
  concepto: yup.string().required('El concepto es requerido'),
  necesidades: yup.array().of(necesidadSchema).default([])
});

export const ratioSemestreSchema = yup.object().shape({
  anio: yup.string().required('El año es requerido'),
  semestre: yup.string().required('El semestre es requerido'),
  numero_estudiantes: yup.number().required('El número de estudiantes es requerido').min(0, 'El número de estudiantes no puede ser negativo'),
  numero_docentes: yup.number().required('El número de docentes es requerido').min(0, 'El número de docentes no puede ser negativo'),
  ratio: yup.number().required('El ratio es requerido').min(0, 'El ratio no puede ser negativo')
});

export const ambienteSchema = yup.object().shape({
  codigo: yup.string().required('El código es requerido'),
  programa: yup.string().required('El programa es requerido'),
  facultad: yup.string().required('La facultad es requerida'),
  local: yup.string().required('El local es requerido')
});

export const ambienteDestinadoSchema = yup.object().shape({
  ambiente: yup.string().required('El ambiente es requerido'),
  facultad: yup.string().required('La facultad es requerida'),
  pabellon: yup.string().required('El pabellón es requerido'),
  codigo: yup.string().required('El código es requerido'),
  aforo: yup.number().required('El aforo es requerido').min(0, 'El aforo no puede ser negativo')
});

export const perfilDocenteSchema = yup.object().shape({
  nombre: yup.string().required('El nombre es requerido'),
  perfil: yup.string().required('El perfil es requerido'),
  tipo: yup.string().required('El tipo es requerido')
});

export const requerimientoSchema = yup.object().shape({
  concepto: yup.string().required('El concepto es requerido'),
  cantidad: yup.number().required('La cantidad es requerida').min(0, 'La cantidad no puede ser negativa')
});

