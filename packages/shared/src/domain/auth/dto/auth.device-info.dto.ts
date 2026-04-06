import {IsString, IsNotEmpty, IsOptional} from 'class-validator';
import {ApiProperty} from '@nestjs/swagger';
import {DeviceInfoType} from "lib/types";

export class AuthDeviceInfoDto implements DeviceInfoType {
    @ApiProperty({example: 'Chrome 120.0.0'})
    @IsString()
    @IsNotEmpty()
    readonly browser: string;

    @ApiProperty({example: 'Windows 11'})
    @IsString()
    @IsNotEmpty()
    readonly os: string;

    @ApiProperty({example: 'Desktop'})
    @IsString()
    @IsNotEmpty()
    readonly platform: string;

    @ApiProperty({example: '127.0.0.1'})
    @IsString()
    @IsOptional()
    readonly ipAddress: string;
}
