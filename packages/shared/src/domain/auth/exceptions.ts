import {HttpStatus} from "@nestjs/common";

export const RegistrationConflictException = {
    message: 'The user with this email has already been registered',
    status: HttpStatus.CONFLICT,
}

export const LoginUnauthorizedException = {
    message: 'Invalid credentials',
    status: HttpStatus.UNAUTHORIZED,
}
export const RefreshUnauthorizedException = {
    message: 'Token expired or invalid',
    status:  HttpStatus.UNAUTHORIZED,
}
