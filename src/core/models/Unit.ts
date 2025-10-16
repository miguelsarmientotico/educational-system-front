import { Expose, Type } from 'class-transformer';

export class Unit {
  @Expose()
  public readonly id?: number;
  @Expose()
  public readonly name!: string;
  @Expose()
  public readonly createdAt?: number;
  @Expose()
  public readonly updatedAt?: number;
  constructor(partial: Partial<Unit>) {
    Object.assign(this, partial);
  }
}

