import { Expose } from 'class-transformer';
import type { ProcessUnitState } from '../enums/processUnit';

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
  constructor(partial: Partial<ProcessUnit>) {
    Object.assign(this, partial);
  }
}
