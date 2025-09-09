import { Expose, Type } from 'class-transformer';

//1.2 diagrama 1 -> nivel 1 : string y nivel 2: string[]
class EstudianteSemestre {
  @Expose()
  public anio: string = '';
  @Expose()
  public porcentaje: number = 0;
  @Expose()
  public semestre: string = '';
  @Expose()
  public estudiantes: number = 0;
}

class Ingreso {
  @Expose()
  public anio: string = '';
  @Expose()
  public semestre: string = '';
  @Expose()
  public monto: number = 0;
}
class FlujoIngreso {
  @Expose()
  public concepto: string = '';
  @Expose()
  public cantidad: number = 0;
  @Expose()
  public monto_personal: number = 0;
  @Expose()
  @Type(() => Ingreso)
  public ingresos: Ingreso[] = [];
}

class Egreso {
  @Expose()
  public anio: string = '';
  @Expose()
  public semestre: string = '';
  @Expose()
  public monto: number = 0;
}
class FlujoEgreso {
  @Expose()
  public concepto: string = '';
  @Expose()
  public cantidad: number = 0;
  @Expose()
  public montoPersonal: number = 0;
  @Expose()
  @Type(() => Egreso)
  public egresos: Egreso[] = [];
}
class Caja {
  @Expose()
  public anio: string = '';
  @Expose()
  public semestre: number = 0;
  @Expose()
  public ingreso: number = 0;
  @Expose()
  public egreso: number = 0;
  @Expose()
  public flujoCaja: number = 0;
}

class DIngreso {
  @Expose()
  public anio: string = '';
  @Expose()
  public semestre: string = '';
  @Expose()
  public monto: number = 0;
}
class DistribucionIngreso {
  @Expose()
  public concepto: string = '';
  @Expose()
  public porcentaje: number = 0;
  @Expose()
  public cantidad: number = 0;
  @Expose()
  @Type(() => Egreso)
  public ingresos: DIngreso[] = [];
}

class Necesidad {
  @Expose()
  public anio: string = '';
  @Expose()
  public semestre: string = '';
  @Expose()
  public cantidad: number = 0;
}
class NecesidadAula {
  @Expose()
  public concepto: string = '';
  @Expose()
  @Type(() => Necesidad)
  public necesidades: Necesidad[] = [];
}

class RatioSemestre {
  @Expose()
  public anio: string = '';
  @Expose()
  public semestre: string = '';
  @Expose()
  public numero_estudiantes: number = 0;
  @Expose()
  public numero_docentes: number = 0;
  @Expose()
  public ratio: number = 0;
}

class Ambiente {
  @Expose()
  public codigo: string = '';
  @Expose()
  public programa: string = '';
  @Expose()
  public facultad: string = '';
  @Expose()
  public local: string = '';
}
class AmbienteDestinado {
  @Expose()
  public ambiente: string = '';
  @Expose()
  public facultad: string = '';
  @Expose()
  public pabellon: string = '';
  @Expose()
  public codigo: string = '';
  @Expose()
  public aforo: number = 0;
}
class PerfilDocente {
  @Expose()
  public nombre: string = '';
  @Expose()
  public perfil: string = '';
  @Expose()
  public tipo: string = '';
}
class Requerimiento {
  @Expose()
  public concepto: string = '';
  @Expose()
  public cantidad: number = 0;
}

export class OperatingPlanSecondTemplate {
  @Expose()
  public readonly id: string = '';

  @Expose()
  public operatingPlanId: number = 0;

  @Expose()
  public caratula_code_latex: string = '';

  //Section 1
  @Expose()
  public section_1_code_latex: string = '';
  @Expose()
  public section_1_guide: string = '';

  @Expose()
  public section_1_title: string = '';
  @Expose()
  public section_1_text: string = '';

  //Section 2
  @Expose()
  public section_2_code_latex: string = '';
  @Expose()
  public section_2_guide: string = '';

  @Expose()
  public section_2_title: string = '';
  @Expose()
  public section_2_text: string = '';

  //Section 3
  @Expose()
  public section_3_code_latex: string = '';
  @Expose()
  public section_3_guide: string = '';

  @Expose()
  public section_3_title: string = '';
  @Expose()
  public section_3_text: string = '';

  //Section 4
  @Expose()
  public section_4_code_latex: string = '';

  @Expose()
  public section_4_title: string = '';

  //Section 4.1
  @Expose()
  public section_4_1_code_latex: string = '';
  @Expose()
  public section_4_1_guide: string = '';

  @Expose()
  public section_4_1_title: string = '';
  @Expose()
  public section_4_1_text: string = '';

  //Section 4.2
  @Expose()
  public section_4_2_code_latex: string = '';
  @Expose()
  public section_4_2_guide: string = '';

  @Expose()
  public section_4_2_title: string = '';
  @Expose()
  public section_4_2_text: string = '';

  @Expose()
  @Type(() => EstudianteSemestre)
  public section_4_2_estudiantes_semestre: EstudianteSemestre[] = [];
  @Expose()
  @Type(() => FlujoIngreso)
  public section_4_2_flujo_ingresos: FlujoIngreso[] = [];
  @Expose()
  @Type(() => FlujoEgreso)
  public section_4_2_flujo_egresos: FlujoEgreso[] = [];
  @Expose()
  @Type(() => Caja)
  public section_4_2_flujo_caja: Caja[] = [];
  @Expose()
  @Type(() => DistribucionIngreso)
  public section_4_2_distribucion_ingresos: DistribucionIngreso[] = [];

  @Expose()
  public section_5_code_latex: string = '';
  @Expose()
  public section_5_guide: string = '';
  @Expose()
  public section_5_title: string = '';
  @Expose()
  @Type(() => NecesidadAula)
  public section_5_necesidades_aula: NecesidadAula[] = [];
  @Expose()
  @Type(() => RatioSemestre)
  public section_5_ratio_estudiantes: RatioSemestre[] = [];
  @Expose()
  @Type(() => Ambiente)
  public section_5_ambientes: Ambiente[] = [];
  @Expose()
  @Type(() => AmbienteDestinado)
  public section_5_ambientes_destinados: AmbienteDestinado[] = [];

  @Expose()
  public section_6_code_latex: string = '';
  @Expose()
  public section_6_guide: string = '';
  @Expose()
  public section_6_title: string = '';
  @Expose()
  @Type(() => PerfilDocente)
  public section_6_listado_docentes: PerfilDocente[] = [];
  @Expose()
  @Type(() => Requerimiento)
  public section_6_requerimientos: Requerimiento[] = [];

  constructor(partial: Partial<OperatingPlanSecondTemplate>) {
    Object.assign(this, partial);
  }
}

