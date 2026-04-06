import {ApiProperty, ApiSchema} from '@nestjs/swagger';
import {Expose} from "class-transformer";
import {AuthTokensType} from "../types";

@ApiSchema({name: 'Tokens'})
export class AuthTokensDto implements AuthTokensType {
    @ApiProperty({
        example: 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...',
    })
    @Expose()
    accessToken: string;

    @ApiProperty({
        example: 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...',
    })
    @Expose()
    refreshToken: string;
}