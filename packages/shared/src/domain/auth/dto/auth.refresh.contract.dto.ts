import {IntersectionType} from '@nestjs/swagger';
import {AuthRefreshTokenDto} from "./auth.refresh-token.dto";
import {AuthWithDeviceInfoDto} from "./auth.with-device-info.dto";
import {AuthRefreshRequestContract} from "../types";

export class AuthRefreshContractDto extends IntersectionType(AuthRefreshTokenDto, AuthWithDeviceInfoDto) implements AuthRefreshRequestContract{
}
