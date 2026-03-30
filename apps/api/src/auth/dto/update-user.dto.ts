import {
  IsUUID,
  IsString,
  MinLength,
  MaxLength,
  IsEmail,
  IsOptional,
  IsDateString, IsNotEmpty,
} from 'class-validator';

export class UpdateUserDto {
  // @IsUUID('7')
  // @IsNotEmpty()
  // id: string;

  @IsOptional()
  @IsEmail({}, { message: 'Please provide a valid email address' })
  email?: string;

  @IsOptional()
  @IsDateString()
  last_login_at?: string | null;
}
