import { Expose, Type } from 'class-transformer';
import type { GradeType, ProgramState, ProgramType } from '../enums/program';

export class Program {
  @Expose()
  public readonly id?: number;
  @Expose()
  public readonly unit_id?: number;
  @Expose()
  public readonly code!: string;
  @Expose()
  public readonly plan_year!: string;
  @Expose()
  public readonly name!: string;
  @Expose()
  public readonly grade_name?: string;
  @Expose()
  public readonly grade_type!: GradeType;
  @Expose()
  public readonly type!: ProgramType;
  @Expose()
  public readonly state?: ProgramState;
  @Expose()
  public readonly file_path?: string;
  @Expose()
  public readonly observation?: string;
  @Expose()
  public readonly created_at?: number;
  @Expose()
  public readonly updated_at?: number;
  constructor(partial: Partial<Program>) {
    Object.assign(this, partial);
  }
}
