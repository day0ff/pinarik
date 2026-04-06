import {IntersectionType} from "@nestjs/swagger";
import {AuthCredentialsDto} from "./auth.credentials.dto";
import {AuthWithDeviceInfoDto} from "./auth.with-device-info.dto";
import {AuthLoginRequestContract} from "../types";

export class AuthLoginContractDto extends IntersectionType(AuthCredentialsDto, AuthWithDeviceInfoDto) implements AuthLoginRequestContract{
}