import { ValidateNested, IsDefined } from 'class-validator';
import { Type } from 'class-transformer';
import {ApiProperty} from "@nestjs/swagger";
import {AuthDeviceInfoDto} from "./auth.device-info.dto";
import {WithDeviceInfoType} from "../types";

export class AuthWithDeviceInfoDto implements WithDeviceInfoType<unknown>{
    @ApiProperty({ type: AuthDeviceInfoDto })
    @ValidateNested()
    @Type(() => AuthDeviceInfoDto)
    @IsDefined()
    readonly deviceInfo: AuthDeviceInfoDto;
}