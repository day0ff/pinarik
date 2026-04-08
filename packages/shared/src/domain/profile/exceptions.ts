import {HttpStatus} from "@nestjs/common";

export const ProfileCreateBadRequestExceptionData = {
    message: "UserId is required",
    status: HttpStatus.BAD_REQUEST,
}

export const ProfileCreateConflictExceptionData = {
    message: 'The user\'s profile has already been created',
    status: HttpStatus.CONFLICT,
}

export const ProfileAvatarNotFoundExceptionData = {
    message: "Avatar not found",
    status: HttpStatus.NOT_FOUND,
}
