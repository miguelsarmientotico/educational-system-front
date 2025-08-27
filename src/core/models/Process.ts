import { Expose } from 'class-transformer';
import type { ProcessState } from '../enums/process';

export class Process {
  @Expose()
  public readonly id?: number;
  @Expose()
  public readonly phase?: string;
  @Expose()
  public readonly year?: string;
  @Expose()
  public readonly opening_date?: Date;
  @Expose()
  public readonly closing_date?: Date;
  @Expose()
  public readonly details?: string;
  @Expose()
  public readonly state?: ProcessState;
  @Expose()
  public readonly created_at?: Date;
  @Expose()
  public readonly updated_at?: Date;
  constructor(partial: Partial<Process>) {
    Object.assign(this, partial);
  }
}
