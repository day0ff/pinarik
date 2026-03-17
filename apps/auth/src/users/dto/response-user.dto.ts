import { Expose, Transform } from 'class-transformer';

export class ResponseUserDto {
  @Expose()
  id: string;

  @Expose()
  email: string;

  @Expose({ name: 'lastLoginAt' })
  @Transform(({ value }) => (value ? new Date(value).toISOString() : null))
  last_login_at: string | null;
}
