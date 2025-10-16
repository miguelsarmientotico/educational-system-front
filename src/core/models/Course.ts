import { Expose } from 'class-transformer';

export class Course {
  @Expose()
  public readonly id?: number;
  @Expose()
  public readonly code?: string;
  @Expose()
  public readonly name?: string;
  @Expose()
  public readonly credits?: number;
  @Expose()
  public readonly total_hours?: number;
  @Expose()
  public readonly semester?: number;
  @Expose()
  public readonly program_id?: number;
  @Expose()
  public readonly created_at?: number;
  @Expose()
  public readonly updated_at?: number;
  constructor(partial: Partial<Course>) {
    Object.assign(this, partial);
  }
}
