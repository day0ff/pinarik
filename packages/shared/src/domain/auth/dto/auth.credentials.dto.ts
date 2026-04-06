import {
    IsString,
    IsNotEmpty,
    MinLength,
    MaxLength,
    // Matches,
} from 'class-validator';
import {ApiSchema, ApiProperty} from '@nestjs/swagger';
import {CredentialsType} from "../types";

@ApiSchema({name: 'Credentials'})
export class AuthCredentialsDto implements CredentialsType {
    @IsString()
    @IsNotEmpty()
    @ApiProperty({example: 'dummy@dayoff.games', required: true})
    readonly email: string;

    @IsString()
    @MinLength(8)
    @MaxLength(24)
    @IsNotEmpty({message: 'Password is required'})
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
    @ApiProperty({
        example: 'strongP@ssword12345678',
        required: true,
        minLength: 8,
        maxLength: 24,
    })
    readonly password: string;
}
