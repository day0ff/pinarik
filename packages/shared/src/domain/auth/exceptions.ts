import {HttpStatus} from "@nestjs/common";

const TokensBadRequestExceptionData = {
    message: [
        "Password is required",
        "password must be shorter than or equal to 24 characters",
        "password must be longer than or equal to 8 characters",
        "password must be a string"
    ],
    status: HttpStatus.BAD_REQUEST,
}

export const AuthRegistrationBadRequestExceptionData = TokensBadRequestExceptionData;

export const AuthRegistrationConflictExceptionData = {
    message: 'The user with this email has already been registered',
    status: HttpStatus.CONFLICT,
}

export const AuthLoginBadRequestExceptionData = TokensBadRequestExceptionData;

export const AuthLoginUnauthorizedExceptionData = {
    message: 'Invalid credentials',
    status: HttpStatus.UNAUTHORIZED,
}

export const RefreshTokenBadRequestExceptionData = {
    message: [
        "Refresh token cannot be empty",
        "Refresh token must be a string"
    ],
    status: HttpStatus.BAD_REQUEST,
};

export const AuthRefreshBadRequestExceptionData = RefreshTokenBadRequestExceptionData;

export const AuthRefreshUnauthorizedExceptionData = {
    message: 'Token expired or invalid',
    status: HttpStatus.UNAUTHORIZED,
}

export const AuthLogoutBadRequestExceptionData = RefreshTokenBadRequestExceptionData;