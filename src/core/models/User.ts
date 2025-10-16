import { Expose, Type } from 'class-transformer';

export class User {
  @Expose()
  public readonly id!: number;
  @Expose()
  public readonly name!: string;
  @Expose()
  public readonly email!: string;
  @Expose()
  public readonly avatar_url!: string;
  constructor(partial: Partial<User>) {
    Object.assign(this, partial);
  }
}

