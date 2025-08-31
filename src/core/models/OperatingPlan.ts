import { Expose } from 'class-transformer';
import type { OperatingPlanState, OperatingPlanUpdateState } from '../enums/operatingPlan';

export class OperatingPlan {
  @Expose()
  public readonly id?: number;
  @Expose()
  public readonly process_unit_id?: number;
  @Expose()
  public readonly program_id?: number;
  @Expose()
  public readonly state?: OperatingPlanState;
  @Expose()
  public readonly details?: string;
  @Expose()
  public readonly update_state?: OperatingPlanUpdateState;
  @Expose()
  public readonly created_at?: Date;
  @Expose()
  public readonly updated_at?: Date;
  constructor(partial: Partial<OperatingPlan>) {
    Object.assign(this, partial);
  }
}
