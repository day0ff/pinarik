import {IntersectionType} from "@nestjs/swagger";
import {AuthCredentialsDto} from "./auth.credentials.dto";
import {AuthWithDeviceInfoDto} from "./auth.with-device-info.dto";
import {AuthRegistrationRequestContract} from "../types";

export class AuthRegistrationContractDto extends IntersectionType(AuthCredentialsDto, AuthWithDeviceInfoDto) implements AuthRegistrationRequestContract{
}