import {
  IsString,
  IsNotEmpty,
} from 'class-validator';

export class AuthRefreshTokenDto {
  @IsString({ message: 'Refresh token must be a string' })
  @IsNotEmpty({ message: 'Refresh token cannot be empty' })
  readonly refreshToken: string;
}
