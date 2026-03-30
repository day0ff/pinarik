import { Expose, Transform } from 'class-transformer';

export class ResponseUserDto {
  @Expose()
  id: string;

  @Expose()
  email: string;

  @Expose()
  @Transform(({ value }) => (value ? new Date(value).toISOString() : null))
  lastLoginAt: string | null;
}
