import {
  IsString,
  IsNotEmpty,
  MinLength,
  MaxLength,
  // Matches,
} from 'class-validator';

export abstract class AuthCredentialsDto {
  @IsString()
  @IsNotEmpty()
  readonly email: string;

  @IsString()
  @MinLength(4)
  @MaxLength(16)
  @IsNotEmpty({ message: 'Password is required' })
  // @MinLength(8, { message: 'Password must be at least 8 characters' })
  // @Matches(/(?=.*[A-Z])/, {
  //   message: 'Password must contain at least one uppercase letter',
  // })
  // @Matches(/(?=.*[a-z])/, {
  //   message: 'Password must contain at least one lowercase letter',
  // })
  // @Matches(/(?=.*\d)/, { message: 'Password must contain at least one number' })
  // @Matches(/(?=.*[!@#$%^&*])/, {
  //   message: 'Password must contain at least one special character',
  // })
  readonly password: string;
}
