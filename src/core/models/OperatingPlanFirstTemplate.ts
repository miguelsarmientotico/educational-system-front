import { Expose, Type } from 'class-transformer';

//1.2 diagrama 1 -> nivel 1 : string y nivel 2: string[]
class Organigrama {
  @Expose()
  public nivel1: string = '';
  @Expose()
  public nivel2: string[] = [];
}

//1.3 fortalezas: string[], oportunidades: string[], debilidades: string[], amenazas: string[]
class Foda {
  @Expose()
  public fortalezas: string[] = [];
  @Expose()
  public oportunidades: string[] = [];
  @Expose()
  public debilidades: string[] = [];
  @Expose()
  public amenazas: string[] = [];
}

//1.4 personal: string[], laboral: string[], formacionDocente: string[]
class Beneficios {
  @Expose()
  public personal: string[] = [];
  @Expose()
  public laboral: string[] = [];
  @Expose()
  public formacion_docente: string[] = [];
}

//2.1 codigo: string, nombre: string, facultad: string, local: string
class Programa {
  @Expose()
  public codigo: string = '';
  @Expose()
  public nombre: string = '';
  @Expose()
  public facultad: string = '';
  @Expose()
  public local: string = '';
}

//2.2 codigo: string, denominacionPrograma: string, denominacionGrado: string
class Grado {
  @Expose()
  public denominacionPrograma: string = '';
  @Expose()
  public denominacionGrado: string = '';
}
//2.4 anio: string, ingresantes: string, matriculados: string, egresados: string, graduados: string
class Funcionamiento {
  @Expose()
  public anio: string = '';
  @Expose()
  public ingresantes: number = 0;
  @Expose()
  public matriculados: number = 0;
  @Expose()
  public egresados: number = 0;
  @Expose()
  public graduados: number = 0;
}

//2.6 objetivosGenerales: string[], objetivosEspecificos: string[]
class Objetivos {
  @Expose()
  public objetivos_generales: string[] = [];
  @Expose()
  public objetivos_especificos: string[] = [];
}

//2.7 competencias [ competencia: { codigo: string, descripcion: string } ]
class Competencia {
  @Expose()
  public codigo: string = '';
  @Expose()
  public descripcion: string = '';
}

//2.7 tabla [semestre, asignatura, competencias: [ codigo: string, descripcion: string ]]
export class AsignaturaWithCompetencias {
  @Expose()
  public semestre: number = 0;
  @Expose()
  public nombre: string = '';
  @Expose()
  public competencias: string[] = [];
}

//2.11 [codigo: string, docente: string, fecha_inicio, fecha_fin]
export class Estudio {
  @Expose()
  public codigo_asignatura: string = '';
  @Expose()
  public nombre_asignatura: string = '';
  @Expose()
  public semestre_asignatura: number = 0;
  @Expose()
  public nombre_docente: string = '';
  @Expose()
  @Type(() => Date)
  public fecha_inicio: Date = new Date();
  @Expose()
  @Type(() => Date)
  public fecha_fin: Date = new Date();;
}

//2.12 nombrePrograma: string, denominacionGrado: string
class ProgramaGrado {
  @Expose()
  public nombre_programa: string = '';
  @Expose()
  public denominacion_grado: string = '';
}

//2.12 [codigo: string, nombreCurso: string, tipo: string, prerequisitos: string[], creditos: number, totalHrs: number, presencialHrs: number, virtualHrs: number]
class PlanEstudio {
  @Expose()
  public codigo: string = '';
  @Expose()
  public asignatura_nombre: string = '';
  @Expose()
  public prerequisitos: string[] = [];
  @Expose()
  public asignatura_tipo: string = '';
  @Expose()
  public creditos: number = 0;
  @Expose()
  public total_hrs: number = 0;
  @Expose()
  public presencial_hrs: number = 0;
  @Expose()
  public virtual_hrs: number = 0;
}

//2.13 [estrategia: string, instrumentos: string[]]
class Estrategia {
  @Expose()
  public estrategia: string = '';
  @Expose()
  public instrumentos: string[] = [];
}

//2.16.1 [semester: number: ]
//2.16.2 [course: string, sumilla: string]
class Sumilla{
  @Expose()
  public asignatura: string = '';
  @Expose()
  public sumilla: string = '';
}

//3 [lineaInvestigaciones: string[]]
class LineaInvestigacionWithDocente {
  @Expose()
  public docente_nombre: string = '';
  @Expose()
  public perfil_docente: string = '';
  @Expose()
  public linea_investigacion: string = '';
}

//3 [docente, perfil, linea Investigacion]
export class OperatingPlanFirstTemplate {
  @Expose()
  public readonly id?: string;

  @Expose()
  public operating_plan_id?: number;

  //Section 1
  @Expose()
  public caratula_code_latex?: string;

  //Section 1
  @Expose()
  public section_1_code_latex?: string;
  @Expose()
  public section_1_guide?: string;

  @Expose()
  public section_1_title?: string;
  @Expose()
  public section_1_text?: string;

  //Section 1.1
  @Expose()
  public section_1_1_code_latex?: string;
  @Expose()
  public section_1_1_guide?: string;

  @Expose()
  public section_1_1_title?: string;
  @Expose()
  public section_1_1_text?: string;

  //Section 1.2
  @Expose()
  public section_1_2_code_latex?: string;
  @Expose()
  public section_1_2_guide?: string;

  @Expose()
  public section_1_2_title?: string;
  @Expose()
  @Type(() => Organigrama)
  public section_1_2_diagram?: Organigrama = new Organigrama();
  @Expose()
  public section_1_2_text?: string;

  //Section 1.3
  @Expose()
  public section_1_3_code_latex?: string;
  @Expose()
  public section_1_3_guide?: string;

  @Expose()
  public section_1_3_title?: string;
  @Expose()
  @Type(() => Foda)
  public section_1_3_foda?: Foda = new Foda();

  //Section 1.4
  @Expose()
  public section_1_4_code_latex?: string;
  @Expose()
  public section_1_4_guide?: string;

  @Expose()
  public section_1_4_title?: string;
  @Expose()
  @Type(() => Beneficios)
  public section_1_4_beneficios?: Beneficios = new Beneficios();

  //Section 2
  @Expose()
  public section_2_code_latex?: string;
  @Expose()
  public section_2_guide?: string;

  @Expose()
  public section_2_title?: string;

  //Section 2.1
  @Expose()
  public section_2_1_code_latex?: string;
  @Expose()
  public section_2_1_guide?: string;

  @Expose()
  public section_2_1_title?: string;
  @Expose()
  @Type(() => Programa)
  public section_2_1_programa?: Programa = new Programa();

  //Section 2.2
  @Expose()
  public section_2_2_code_latex?: string;
  @Expose()
  public section_2_2_guide?: string;

  @Expose()
  public section_2_2_title?: string;
  @Expose()
  @Type(() => Grado)
  public section_2_2_grado?: Grado = new Grado()

  //Section 2.3
  @Expose()
  public section_2_3_code_latex?: string;
  @Expose()
  public section_2_3_guide?: string;

  @Expose()
  public section_2_3_title?: string;
  @Expose()
  public section_2_3_text?: string;

  //Section 2.4
  @Expose()
  public section_2_4_code_latex?: string;
  @Expose()
  public section_2_4_guide?: string;

  @Expose()
  public section_2_4_title?: string;
  @Expose()
  public section_2_4_text?: string;
  @Expose()
  @Type(() => Funcionamiento)
  public section_2_4_funcionamiento_list?: Funcionamiento[] = [];

  //Section 2.5
  @Expose()
  public section_2_5_code_latex?: string;
  @Expose()
  public section_2_5_guide?: string;

  @Expose()
  public section_2_5_title?: string;

  @Expose()
  public section_2_5_text?: string;

  //Section 2.6
  @Expose()
  public section_2_6_code_latex?: string;
  @Expose()
  public section_2_6_guide?: string;

  @Expose()
  public section_2_6_title?: string;
  @Expose()
  @Type(() => Objetivos)
  public section_2_6_objetivos?: Objetivos = new Objetivos();

  //Section 2.7
  @Expose()
  public section_2_7_code_latex?: string;
  @Expose()
  public section_2_7_guide?: string;

  @Expose()
  public section_2_7_title?: string;
  @Expose()
  @Type(() => Competencia)
  public section_2_7_competencias?: Competencia[] = [];
  @Expose()
  @Type(() => AsignaturaWithCompetencias)
  public section_2_7_asignaturas_competencias?: AsignaturaWithCompetencias[] = [];

  //Section 2.8
  @Expose()
  public section_2_8_code_latex?: string;
  @Expose()
  public section_2_8_guide?: string;

  @Expose()
  public section_2_8_title?: string;
  @Expose()
  public section_2_8_text?: string;

  //Section 2.9
  @Expose()
  public section_2_9_code_latex?: string;
  @Expose()
  public section_2_9_guide?: string;

  @Expose()
  public section_2_9_title?: string;
  @Expose()
  public section_2_9_text?: string;

  //Section 2.10
  @Expose()
  public section_2_10_code_latex?: string;
  @Expose()
  public section_2_10_guide?: string;

  @Expose()
  public section_2_10_title?: string;
  @Expose()
  public section_2_10_text?: string;

  //Section 2.11
  @Expose()
  public section_2_11_code_latex?: string;
  @Expose()
  public section_2_11_guide?: string;

  @Expose()
  public section_2_11_title?: string;
  @Expose()
  @Type(() => Estudio)
  public section_2_11_actualizacion?: Estudio[] = [];
  @Expose()
  public section_2_11_path?: string;

  //Section 2.12
  @Expose()
  public section_2_12_code_latex?: string;
  @Expose()
  public section_2_12_guide?: string;

  @Expose()
  public section_2_12_title?: string;
  @Expose()
  @Type(() => ProgramaGrado)
  public section_2_12_denominacion?: ProgramaGrado = new ProgramaGrado();
  @Expose()
  @Type(() => PlanEstudio)
  public section_2_12_plan_estudios?: PlanEstudio[] = [];

  //Section 2.13
  @Expose()
  public section_2_13_code_latex?: string;
  @Expose()
  public section_2_13_guide?: string;

  @Expose()
  public section_2_13_title?: string;
  @Expose()
  public section_2_13_text?: string;
  @Expose()
  @Type(() => Estrategia)
  public section_2_13_estrategias?: Estrategia[] = [];

  //Section 2.14
  @Expose()
  public section_2_14_code_latex?: string;
  @Expose()
  public section_2_14_guide?: string;

  @Expose()
  public section_2_14_title?: string;
  @Expose()
  public section_2_14_text?: string;

  //Section 2.15
  @Expose()
  public section_2_15_code_latex?: string;
  @Expose()
  public section_2_15_guide?: string;

  @Expose()
  public section_2_15_title?: string;
  @Expose()
  public section_2_15_text?: string;

  //Section 2.16
  @Expose()
  public section_2_16_code_latex?: string;
  @Expose()
  public section_2_16_guide?: string;

  @Expose()
  public section_2_16_title?: string;
  @Expose()
  public section_2_16_text?: string;

  //Section 2.16.1
  @Expose()
  public section_2_16_1_code_latex?: string;
  @Expose()
  public section_2_16_1_guide?: string;

  @Expose()
  public section_2_16_1_title?: string;

  @Expose()
  public section_2_16_1_path?: string;

  //Section 2.16.2
  @Expose()
  public section_2_16_2_guide?: string;
  @Expose()
  public section_2_16_2_code_latex?: string;

  @Expose()
  public section_2_16_2_title?: string;
  @Expose()
  @Type(() => Sumilla)
  public section_2_16_2_sumillas?: Sumilla[] = [];

  //Section 3
  @Expose()
  public section_3_code_latex?: string;
  @Expose()
  public section_3_guide?: string;

  @Expose()
  public section_3_title?: string;
  @Expose() // Falta
  public section_3_linea_investigaciones?: string[] = [];

  @Expose()
  @Type(() => LineaInvestigacionWithDocente)
  public section_3_linea_investigacion_with_docente: LineaInvestigacionWithDocente[] = [];

  constructor(partial: Partial<OperatingPlanFirstTemplate>) {
    Object.assign(this, partial);
  }
}

