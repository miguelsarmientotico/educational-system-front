import { Expose } from 'class-transformer';
import type { Course } from './Course';

export class OperatingPlanCourse {
  @Expose()
  public readonly id?: number;
  @Expose()
  public readonly operating_plan_id?: number;
  @Expose()
  public readonly course_id?: number;
  @Expose()
  public readonly in_person_hours?: number;
  @Expose()
  public readonly remote_hours?: number;
  @Expose()
  public readonly course?: Course;
  constructor(partial: Partial<OperatingPlanCourse>) {
    Object.assign(this, partial);
  }
}
