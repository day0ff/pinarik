import { ApiProperty } from '@nestjs/swagger';

export class ErrorTokensResponseDto {
    @ApiProperty({ example: 409 })
    status: number;

    @ApiProperty({
        example: 'The user with this email has already been registered',
    })
    message: string;
}