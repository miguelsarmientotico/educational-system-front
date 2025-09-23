import { Expose } from 'class-transformer';
import type { ProcessUnitState } from '../enums/processUnit';
import type { Unit } from './Unit';

export class ProcessUnit {
  @Expose()
  public readonly id?: number;
  @Expose()
  public readonly process_id?: number;
  @Expose()
  public readonly unit_id?: number;
  @Expose()
  public readonly state?: ProcessUnitState;
  @Expose()
  public readonly observation?: string;
  @Expose()
  public readonly created_at?: Date;
  @Expose()
  public readonly updated_at?: Date;
  @Expose()
  public readonly unit?: Unit;

  constructor(partial: Partial<ProcessUnit>) {
    Object.assign(this, partial);
  }
}
