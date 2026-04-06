import {
  IsString,
  IsNotEmpty,
} from 'class-validator';
import { ApiProperty, ApiSchema } from '@nestjs/swagger';
import {AuthRefreshToken} from "../types";

@ApiSchema({ name: 'RefreshToken' })
export class AuthRefreshTokenDto implements AuthRefreshToken{
  @IsString({ message: 'Refresh token must be a string' })
  @IsNotEmpty({ message: 'Refresh token cannot be empty' })
  @ApiProperty({
    example: 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...',
    required: true,
  })
  readonly refreshToken: string;
}
