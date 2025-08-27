import { Expose, Type } from 'class-transformer';

export class UserOptions {
  @Expose()
  public readonly id?: number;
  @Expose()
  public readonly name?: string;
  @Expose()
  public readonly email?: string;
  @Expose()
  public readonly role?: string;
  @Expose()
  public readonly unit_id?: string;
  constructor(partial: Partial<UserOptions>) {
    Object.assign(this, partial);
  }
}

