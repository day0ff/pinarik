import {HttpStatus, ValidationPipe} from '@nestjs/common';
import {RpcException} from '@nestjs/microservices';

export const RpcValidationPipe = new ValidationPipe({
    whitelist: true,
    forbidNonWhitelisted: true,
    transform: true,
    exceptionFactory: (errors) => {
        const messages = errors.map((err) =>
            Object.values(err.constraints || {}),
        );

        return new RpcException({
            message: messages.length === 1 ? messages[0] : messages,
            status: HttpStatus.BAD_REQUEST,
        });
    },
});