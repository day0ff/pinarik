import { ApiProperty, ApiSchema } from '@nestjs/swagger';
import {AuthLogoutResponseContract} from "../types";

@ApiSchema({ name: 'Success' })
export class AuthSuccessDto implements AuthLogoutResponseContract{
    @ApiProperty({
        example: 'true',
        required: true,
    })
    readonly success: true;
}
