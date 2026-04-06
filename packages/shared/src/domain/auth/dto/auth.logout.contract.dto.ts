import {IntersectionType} from '@nestjs/swagger';
import {AuthRefreshTokenDto} from "./auth.refresh-token.dto";
import {AuthWithDeviceInfoDto} from "./auth.with-device-info.dto";
import {AuthLogoutRequestContract} from "../types";

export class AuthLogoutContractDto extends IntersectionType(AuthRefreshTokenDto, AuthWithDeviceInfoDto) implements AuthLogoutRequestContract{
}
